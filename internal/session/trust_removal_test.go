package session_test

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
)

type trustTestDriver struct {
	*driver.GenericCLIDriver

	prepare    func(context.Context, string) error
	spawnCheck func(string) error
	fail       bool
	trustID    string
}

func (d *trustTestDriver) WorkspaceTrustID() string {
	return d.trustID
}

func (d *trustTestDriver) PrepareWorkspace(ctx context.Context, path string) error {
	return d.prepare(ctx, path)
}
func (d *trustTestDriver) Spawn(cfg driver.AgentConfig) (*driver.SessionHandle, error) {
	if d.spawnCheck != nil {
		if err := d.spawnCheck(cfg.WorkingDir); err != nil {
			return nil, err
		}
	}
	if d.fail {
		return nil, errors.New("spawn failed")
	}
	cfg.Driver = "cat"
	return d.GenericCLIDriver.Spawn(cfg)
}

//nolint:govet,gocognit,gocyclo,cyclop // Covers both trust grants, restart, cleanup failure and retry.
func TestTemporarySessionTrustCleanupSurvivesRestartAndCanRetry(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	registry := driver.NewRegistry()
	registry.Register("codex-test", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewCodexCLIDriver().PrepareWorkspace, trustID: driver.NewCodexCLIDriver().WorkspaceTrustID(),
		}
	})
	registry.Register("claude-test", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewClaudeCodeDriver().PrepareWorkspace, trustID: driver.NewClaudeCodeDriver().WorkspaceTrustID(),
			spawnCheck: func(path string) error {
				data, err := os.ReadFile(filepath.Join(home, ".claude.json"))
				if err != nil {
					return err
				}
				var cfg struct {
					Projects map[string]map[string]json.RawMessage `json:"projects"`
				}
				if err = json.Unmarshal(data, &cfg); err != nil {
					return err
				}
				if string(cfg.Projects[path]["hasTrustDialogAccepted"]) != "true" {
					return errors.New("Claude trust absent before spawn")
				}
				return nil
			}}
	})
	legacy := filepath.Join(home, ".claude", "settings.json")
	if err := os.MkdirAll(filepath.Dir(legacy), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(legacy, []byte("{legacy-invalid"), 0600); err != nil {
		t.Fatal(err)
	}
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
	card := config.IDCard{ID: "a", Name: "a", Driver: "codex-test", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, ok := manager.GetSession(id)
	if !ok {
		t.Fatal("missing session")
	}
	if err := driver.NewCodexCLIDriver().PrepareWorkspace(context.Background(), "/other"); err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	claudePath := filepath.Join(home, ".claude.json")
	seed := `{"root":"preserve","projects":{"/other":{"hasTrustDialogAccepted":true},` +
		strconv.Quote(snap.WorkingDir) + `:{"keep":"metadata"}}}`
	if err := os.WriteFile(claudePath, []byte(seed), 0600); err != nil {
		t.Fatal(err)
	}
	card.ID = "b"
	card.Driver = "claude-test"
	if err := testSwitchAgent(manager, id, card, nil, nil, nil); err != nil {
		t.Fatal(err)
	}
	var before struct {
		Projects map[string]map[string]json.RawMessage `json:"projects"`
	}
	claudeData, err := os.ReadFile(claudePath)
	if err != nil {
		t.Fatal(err)
	}
	if err = json.Unmarshal(claudeData, &before); err != nil {
		t.Fatal(err)
	}
	if string(before.Projects[snap.WorkingDir]["hasTrustDialogAccepted"]) != "true" || before.Projects[snap.OriginalDir] != nil {
		t.Fatalf("wrong workspace trust: %s", claudeData)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	manager.Shutdown()
	restored := newTestManager(t, repo.Dir(), repo)
	valid, err := os.ReadFile(claudePath)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(claudePath, []byte("{"), 0600); err != nil {
		t.Fatal(err)
	}
	result, err := restored.RemoveDetailed(id)
	if !errors.Is(err, session.ErrTrustCleanup) || result.InMemoryRemoved {
		t.Fatalf("expected retryable failure: %#v %v", result, err)
	}
	if _, ok := restored.GetSession(id); !ok {
		t.Fatal("failed deletion discarded session")
	}
	if _, err := os.Stat(snap.WorkingDir); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(claudePath, valid, 0600); err != nil {
		t.Fatal(err)
	}
	result, err = restored.RemoveDetailed(id)
	if err != nil || !result.InMemoryRemoved || !result.TemporaryWorkspaceRemoved {
		t.Fatalf("retry failed: %#v %v", result, err)
	}
	codex, err := os.ReadFile(filepath.Join(home, ".codex/config.toml"))
	if err != nil || strings.Contains(string(codex), snap.WorkingDir) || !strings.Contains(string(codex), "/other") {
		t.Fatalf("Codex trust cleanup or preservation failed: %v", err)
	}
	cleaned, err := os.ReadFile(claudePath)
	if err != nil {
		t.Fatal(err)
	}
	var after struct {
		Root     string                                `json:"root"`
		Projects map[string]map[string]json.RawMessage `json:"projects"`
	}
	if err = json.Unmarshal(cleaned, &after); err != nil {
		t.Fatal(err)
	}
	if after.Root != "preserve" || after.Projects["/other"] == nil ||
		after.Projects[snap.WorkingDir]["hasTrustDialogAccepted"] != nil ||
		string(after.Projects[snap.WorkingDir]["keep"]) != `"metadata"` {
		t.Fatalf("cleanup lost project data: %s", cleaned)
	}
	legacyData, err := os.ReadFile(legacy)
	if err != nil || string(legacyData) != "{legacy-invalid" {
		t.Fatalf("legacy settings changed: %q %v", legacyData, err)
	}
}

//nolint:govet // Error variables are scoped to individual test assertions.
func TestNonTemporarySessionDeletionPreservesTrust(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo)
	id, err := testLaunch(manager, config.IDCard{ID: "a", Name: "a", Driver: "cat", WorkspaceID: workspaceID}, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, _ := manager.GetSession(id)
	if err := driver.NewCodexCLIDriver().PrepareWorkspace(context.Background(), snap.WorkingDir); err != nil {
		t.Fatal(err)
	}
	if err := driver.NewClaudeCodeDriver().PrepareWorkspace(context.Background(), snap.WorkingDir); err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(filepath.Join(home, ".codex/config.toml"))
	if err != nil || !strings.Contains(string(data), snap.WorkingDir) {
		t.Fatal("non-temporary trust was removed")
	}
	claude, err := os.ReadFile(filepath.Join(home, ".claude.json"))
	if err != nil || !strings.Contains(string(claude), "hasTrustDialogAccepted") || !strings.Contains(string(claude), snap.WorkingDir) {
		t.Fatal("non-temporary Claude trust was removed")
	}
}

func TestFailedTemporaryLaunchRemovesTrust(t *testing.T) {
	for _, tc := range []struct {
		name, path, grant string
		prepare           func(context.Context, string) error
	}{
		{"codex", ".codex/config.toml", "trust_level", driver.NewCodexCLIDriver().PrepareWorkspace},
		{"claude", ".claude.json", "hasTrustDialogAccepted", driver.NewClaudeCodeDriver().PrepareWorkspace},
		{"agy", ".gemini/antigravity-cli/settings.json", "", driver.NewAntigravityCLIDriver().PrepareWorkspace},
	} {
		t.Run(tc.name, func(t *testing.T) {
			home := t.TempDir()
			t.Setenv("HOME", home)
			repo, workspaceID := workspaceValidationRepository(t)
			registry := driver.NewRegistry()
			registry.Register("fail", func() driver.AgentDriver {
				return &trustTestDriver{
					GenericCLIDriver: driver.NewGenericCLIDriver(),
					prepare:          tc.prepare, fail: true, trustID: tc.name,
				}
			})
			manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
			launchID := "4b8bf9e4-d142-4d3d-a505-9e144db81ce0"
			_, err := testLaunchWithIDContext(manager, context.Background(), launchID,
				config.IDCard{ID: "a", Name: "a", Driver: "fail", WorkspaceID: workspaceID, UseTmpWorkspace: true},
				nil,
				nil,
				nil,
			)
			if err == nil {
				t.Fatal("expected spawn failure")
			}
			marker := filepath.Join(repo.Dir(), "workspace-trust", launchID+".json")
			if _, statErr := os.Stat(marker); !errors.Is(statErr, os.ErrNotExist) {
				t.Fatalf("standalone checkpoint remains: %v", statErr)
			}
			data, err := os.ReadFile(filepath.Join(home, tc.path))
			if err != nil {
				t.Fatal(err)
			}
			if tc.name == "agy" {
				var settings struct {
					Paths []string `json:"trustedWorkspaces"`
				}
				if unmarshalErr := json.Unmarshal(data, &settings); unmarshalErr != nil || len(settings.Paths) != 0 {
					t.Fatalf("failed launch left trust grant: %s (%v)", data, unmarshalErr)
				}
			} else if strings.Contains(string(data), tc.grant) {
				t.Fatalf("failed launch left trust grant: %s", data)
			}
		})
	}
}

func agyTestRegistry() *driver.MapRegistry {
	registry := driver.NewRegistry()
	registry.Register("agy-test", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewAntigravityCLIDriver().PrepareWorkspace,
			trustID:          driver.NewAntigravityCLIDriver().WorkspaceTrustID(),
		}
	})
	return registry
}

func writeMalformedAgySettings(t *testing.T, home string) string {
	t.Helper()
	path := filepath.Join(home, ".gemini/antigravity-cli/settings.json")
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte("{"), 0600); err != nil {
		t.Fatal(err)
	}
	return path
}

//nolint:govet,gocognit,nestif // Both launch and switch exercise the complete failure and cleanup paths.
func TestAgyPreparationFailureDoesNotLeaveNewTrustObligation(t *testing.T) {
	for _, operation := range []string{"launch", "switch"} {
		t.Run(operation, func(t *testing.T) {
			home := t.TempDir()
			t.Setenv("HOME", home)
			tmp := t.TempDir()
			t.Setenv("KANKURO_TMP_DIR", tmp)
			repo, workspaceID := workspaceValidationRepository(t)
			manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(agyTestRegistry()))
			card := config.IDCard{ID: "cat", Name: "cat", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
			var id string
			if operation == "switch" {
				var err error
				id, err = testLaunch(manager, card, nil, nil, nil)
				if err != nil {
					t.Fatal(err)
				}
				if err := manager.Kill(id); err != nil {
					t.Fatal(err)
				}
			}
			writeMalformedAgySettings(t, home)
			card.ID = "agy"
			card.Driver = "agy-test"
			if operation == "launch" {
				id = "4b8bf9e4-d142-4d3d-a505-9e144db81ce0"
				_, err := testLaunchWithIDContext(manager, context.Background(), id, card, nil, nil, nil)
				if err == nil {
					t.Fatal("expected preparation failure")
				}
				if _, err := os.Stat(filepath.Join(tmp, id)); !errors.Is(err, os.ErrNotExist) {
					t.Fatalf("temporary copy remains: %v", err)
				}
			} else {
				if err := testSwitchAgent(manager, id, card, nil, nil, nil); err == nil {
					t.Fatal("expected switch failure")
				}
				if err := manager.Remove(id); err != nil {
					t.Fatalf("failed switch blocked deletion: %v", err)
				}
			}
			marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
			if _, statErr := os.Stat(marker); !errors.Is(statErr, os.ErrNotExist) {
				t.Fatalf("standalone checkpoint remains: %v", statErr)
			}
		})
	}
}

//nolint:govet // Errors are scoped to individual test assertions.
func TestAgyTrustCleanupWhenTemporaryRootMissing(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(agyTestRegistry()))
	card := config.IDCard{ID: "agy", Name: "agy", Driver: "agy-test", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, found := manager.GetSession(id)
	if !found {
		t.Fatal("missing session")
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	if err := os.RemoveAll(filepath.Dir(snap.WorkingDir)); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(filepath.Join(home, ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	var settings struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if err := json.Unmarshal(data, &settings); err != nil {
		t.Fatal(err)
	}
	for _, path := range settings.Paths {
		if path == snap.WorkingDir {
			t.Fatal("Agy trust remains")
		}
	}
}

//nolint:govet,gocognit // Verify both new and pre-existing obligations across the complete failure and deletion paths.
func TestAgyPreRenameFailurePreservesOnlyEarlierTrust(t *testing.T) {
	for _, earlier := range []bool{false, true} {
		t.Run(strconv.FormatBool(earlier), func(t *testing.T) {
			home := t.TempDir()
			t.Setenv("HOME", home)
			repo, workspaceID := workspaceValidationRepository(t)
			registry := agyTestRegistry()
			manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
			card := config.IDCard{ID: "cat", Name: "cat", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
			if earlier {
				card.ID = "agy"
				card.Driver = "agy-test"
			}
			id, err := testLaunch(manager, card, nil, nil, nil)
			if err != nil {
				t.Fatal(err)
			}
			if err := manager.Kill(id); err != nil {
				t.Fatal(err)
			}
			if earlier {
				card.ID = "cat"
				card.Driver = "cat"
				if err := testSwitchAgent(manager, id, card, nil, nil, nil); err != nil {
					t.Fatal(err)
				}
				if err := manager.Kill(id); err != nil {
					t.Fatal(err)
				}
			}
			path := filepath.Join(home, ".gemini/antigravity-cli/settings.json")
			if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
				t.Fatal(err)
			}
			// Remove any existing grant so preparation has to attempt a settings write.
			original := `{"trustedWorkspaces":[]}`
			if err := os.WriteFile(path, []byte(original), 0600); err != nil {
				t.Fatal(err)
			}
			dir := filepath.Dir(path)
			if err := os.Chmod(dir, 0500); err != nil {
				t.Fatal(err)
			}
			t.Cleanup(func() {
				if err := os.Chmod(dir, 0700); err != nil {
					t.Error(err)
				}
			})
			probe, err := os.CreateTemp(dir, "probe-")
			if err == nil {
				name := probe.Name()
				if err := probe.Close(); err != nil {
					t.Fatal(err)
				}
				if err := os.Remove(name); err != nil {
					t.Fatal(err)
				}
				t.Skip("process bypasses directory permissions")
			}
			if !errors.Is(err, os.ErrPermission) {
				t.Fatal(err)
			}
			card.ID = "agy"
			card.Driver = "agy-test"
			switchErr := testSwitchAgent(manager, id, card, nil, nil, nil)
			if !errors.Is(switchErr, driver.ErrWorkspaceTrustNotWritten) || !errors.Is(switchErr, os.ErrPermission) {
				t.Fatalf("expected known no-write permission failure: %v", switchErr)
			}
			if settings, readErr := os.ReadFile(path); readErr != nil || string(settings) != original {
				t.Fatalf("settings changed on pre-rename failure: %s (%v)", settings, readErr)
			}
			if err := os.Chmod(dir, 0700); err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(path, []byte("{"), 0600); err != nil {
				t.Fatal(err)
			}
			err = manager.Remove(id)
			if earlier {
				if !errors.Is(err, session.ErrTrustCleanup) {
					t.Fatalf("earlier grant was not retained: %v", err)
				}
				if err := os.WriteFile(path, []byte(`{"trustedWorkspaces":[]}`), 0600); err != nil {
					t.Fatal(err)
				}
				if err := manager.Remove(id); err != nil {
					t.Fatal(err)
				}
			} else if err != nil {
				t.Fatalf("failed first switch blocked deletion: %v", err)
			}
		})
	}
}
