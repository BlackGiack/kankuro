package session_test

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"slices"
	"sync"
	"sync/atomic"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
)

type captureAgyDriver struct {
	*driver.AntigravityCLIDriver

	output  chan []byte
	done    chan struct{}
	status  atomic.Bool
	stop    sync.Once
	capture *agyCapture
}

type agyCapture struct {
	mu      sync.Mutex
	configs []driver.AgentConfig
}

func (d *captureAgyDriver) Spawn(cfg driver.AgentConfig) (*driver.SessionHandle, error) {
	data, err := os.ReadFile(filepath.Join(os.Getenv("HOME"), ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		return nil, err
	}
	var settings struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if unmarshalErr := json.Unmarshal(data, &settings); unmarshalErr != nil {
		return nil, unmarshalErr
	}
	if !slices.Contains(settings.Paths, cfg.WorkingDir) {
		return nil, errors.New("workspace not trusted before spawn")
	}
	d.capture.mu.Lock()
	d.capture.configs = append(d.capture.configs, cfg)
	d.capture.mu.Unlock()
	d.output = make(chan []byte)
	d.done = make(chan struct{})
	d.status.Store(true)
	return &driver.SessionHandle{Output: d.output, Done: d.done}, nil
}

func (d *captureAgyDriver) Kill() error {
	d.stop.Do(func() {
		close(d.output)
		close(d.done)
		d.status.Store(false)
	})
	return nil
}

func (d *captureAgyDriver) GetStatus() driver.SessionStatus {
	if d.status.Load() {
		return driver.StatusRunning
	}
	return driver.StatusTerminated
}

func (c *agyCapture) capturedArgs(index int) []string {
	c.mu.Lock()
	defer c.mu.Unlock()
	return slices.Clone(c.configs[index].Args)
}

//nolint:gocognit,golines // One lifecycle integration keeps registration and per-card resume assertions together.
func TestAgyResumeLifecycleUsesSelectedNativeID(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	repo, workspaceID := workspaceValidationRepository(t)
	registry := driver.NewBuiltinRegistry()
	capture := &agyCapture{}
	registry.Register("agy", func() driver.AgentDriver {
		return &captureAgyDriver{AntigravityCLIDriver: driver.NewAntigravityCLIDriver(), capture: capture}
	})
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
	manager.SetMCPEndpoint("http://127.0.0.1:43210/mcp")

	card := config.IDCard{ID: "agy-card", Name: "Agy", Driver: "agy", Model: "sonnet", ReasoningEffort: "high", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	sessionID, err := testLaunch(manager, card, nil, nil, config.BuiltinMCPs())
	if err != nil {
		t.Fatalf("fresh launch: %v", err)
	}
	wantNew := []string{"--model", "sonnet", "--effort", "high"}
	if got := capture.capturedArgs(0); !slices.Equal(got, wantNew) {
		t.Fatalf("fresh Agy args = %#v, want %#v", got, wantNew)
	}
	snapshot, found := manager.GetSession(sessionID)
	if !found {
		t.Fatal("fresh session was not published")
	}
	originalWorkingDir := snapshot.WorkingDir
	markerName := "workspace-marker"
	if err := os.WriteFile(filepath.Join(originalWorkingDir, markerName), []byte("keep"), 0o600); err != nil {
		t.Fatal(err)
	}
	assertWorkspace := func(stage string) {
		t.Helper()
		current, published := manager.GetSession(sessionID)
		if !published {
			t.Fatalf("%s: session was not published", stage)
		}
		if current.WorkingDir != originalWorkingDir {
			t.Fatalf("%s: working directory = %q, want original %q", stage, current.WorkingDir, originalWorkingDir)
		}
		content, markerErr := os.ReadFile(filepath.Join(current.WorkingDir, markerName))
		if markerErr != nil || string(content) != "keep" {
			t.Fatalf("%s: workspace marker = %q, %v", stage, content, markerErr)
		}
	}
	token := tokenFromConfig(t, driver.MCPConfigPath(snapshot.WorkingDir))
	if _, err := manager.RegisterConversation(token, "6cbf35c6-7e9d-4cb5-aefc-0ad55096ed8d", "Saved work"); err != nil {
		t.Fatalf("register native Agy conversation: %v", err)
	}
	if err := manager.Kill(sessionID); err != nil {
		t.Fatalf("stop fresh activation: %v", err)
	}
	card.ReasoningEffort = "medium"
	if err := testRelaunchWithChoice(manager, sessionID, card, session.ConversationChoice{ID: "6cbf35c6-7e9d-4cb5-aefc-0ad55096ed8d"}); err != nil {
		t.Fatalf("resume saved Agy conversation: %v", err)
	}
	wantResume := []string{"--model", "sonnet", "--effort", "medium", "--resume", "6cbf35c6-7e9d-4cb5-aefc-0ad55096ed8d"}
	if got := capture.capturedArgs(1); !slices.Equal(got, wantResume) {
		t.Fatalf("resumed Agy args = %#v, want %#v", got, wantResume)
	}
	assertWorkspace("saved-conversation relaunch")
	if err := manager.Kill(sessionID); err != nil {
		t.Fatalf("stop resumed activation: %v", err)
	}
	if err := testRelaunchWithChoice(manager, sessionID, card, session.ConversationChoice{New: true}); err != nil {
		t.Fatalf("start new Agy conversation: %v", err)
	}
	wantNew = []string{"--model", "sonnet", "--effort", "medium"}
	if got := capture.capturedArgs(2); !slices.Equal(got, wantNew) {
		t.Fatalf("new Agy args = %#v, want %#v", got, wantNew)
	}
	assertWorkspace("new-conversation relaunch")
	if err := manager.Kill(sessionID); err != nil {
		t.Fatalf("stop new activation: %v", err)
	}
	if err := manager.Remove(sessionID); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(filepath.Join(os.Getenv("HOME"), ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	var settings struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if err := json.Unmarshal(data, &settings); err != nil {
		t.Fatal(err)
	}
	if slices.Contains(settings.Paths, originalWorkingDir) {
		t.Fatal("temporary trust remains after deletion")
	}
}
