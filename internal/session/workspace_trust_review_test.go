package session_test

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
)

func writeReviewSettings(t *testing.T, home, name, content string) {
	t.Helper()
	path := filepath.Join(home, name)
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte(content), 0600); err != nil {
		t.Fatal(err)
	}
}

func reviewRegistry() *driver.MapRegistry {
	registry := driver.NewRegistry()
	registry.Register("trust-codex", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewCodexCLIDriver().PrepareWorkspace, trustID: driver.NewCodexCLIDriver().WorkspaceTrustID(),
		}
	})
	return registry
}

//nolint:govet // Errors are scoped to test assertions.
func TestTemporaryGenericTrustIgnoresAllMalformedSettings(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo)
	card := config.IDCard{ID: "generic", Name: "generic", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{".codex/config.toml", ".claude.json", ".gemini/antigravity-cli/settings.json"} {
		writeReviewSettings(t, home, path, "{")
	}
	if err := manager.Remove(id); err != nil {
		t.Fatalf("unrelated settings blocked deletion: %v", err)
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestTrackedTrustScopesErrorsAndRetries(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(reviewRegistry()))
	card := config.IDCard{ID: "codex", Name: "codex", Driver: "trust-codex", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	writeReviewSettings(t, home, ".claude.json", "{")
	path := filepath.Join(home, ".codex/config.toml")
	valid, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte("[broken"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveDetailed(id); !errors.Is(err, session.ErrTrustCleanup) {
		t.Fatalf("expected tracked cleanup error: %v", err)
	}
	if err := os.WriteFile(path, valid, 0600); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatalf("retry with unrelated malformed settings: %v", err)
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestLegacyTrustSweepAfterSwitchContinuesPastErrors(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(reviewRegistry()))
	card := config.IDCard{ID: "codex", Name: "codex", Driver: "trust-codex", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, found := manager.GetSession(id)
	if !found {
		t.Fatal("session missing")
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	if err := os.Remove(marker); err != nil {
		t.Fatal(err)
	}
	card.ID = "generic"
	card.Driver = "cat"
	if err := testSwitchAgent(manager, id, card, nil, nil, nil); err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(marker); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("legacy fallback replaced: %v", err)
	}
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(context.Background(), snap.WorkingDir); err != nil {
		t.Fatal(err)
	}
	writeReviewSettings(t, home, ".claude.json", "{")
	if _, err := manager.RemoveDetailed(id); !errors.Is(err, session.ErrTrustCleanup) {
		t.Fatalf("expected legacy error: %v", err)
	}
	codex, err := os.ReadFile(filepath.Join(home, ".codex/config.toml"))
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(codex), snap.WorkingDir) {
		t.Fatalf("legacy sweep did not continue: %s", codex)
	}
	agy, err := os.ReadFile(filepath.Join(home, ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(agy), snap.WorkingDir) {
		t.Fatalf("legacy sweep stopped after error: %s", agy)
	}
	writeReviewSettings(t, home, ".claude.json", "{}")
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestTrustCleanupCheckpointSurvivesResidualRetry(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(reviewRegistry()))
	card := config.IDCard{ID: "codex", Name: "codex", Driver: "trust-codex", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, found := manager.GetSession(id)
	if !found {
		t.Fatal("session missing")
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	sessionPath := filepath.Join(repo.Dir(), "sessions", id+".json")
	if err := os.Remove(sessionPath); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(sessionPath, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(sessionPath, "block"), []byte("x"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveDetailed(id); err == nil {
		t.Fatal("expected session deletion failure")
	}
	marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	data, err := os.ReadFile(marker)
	if err != nil {
		t.Fatal(err)
	}
	var record struct {
		Drivers []string `json:"drivers"`
	}
	if err := json.Unmarshal(data, &record); err != nil || record.Drivers == nil || len(record.Drivers) != 0 {
		t.Fatalf("missing empty checkpoint: %s %v", data, err)
	}
	writeReviewSettings(t, home, ".claude.json", "{")
	if err := os.RemoveAll(sessionPath); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveResidual(context.Background(), id, snap.WorkingDir, filepath.Dir(snap.WorkingDir), true); err != nil {
		t.Fatalf("retry swept unrelated settings: %v", err)
	}
	if _, err := os.Stat(marker); err != nil {
		t.Fatalf("residual cleanup did not retain the checkpoint: %v", err)
	}
	if err := manager.RetireCompletedWorkspaceTrust(id, snap.WorkingDir); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(marker); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("checkpoint not retired: %v", err)
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestUncertainPreparationKeepsTrustObligation(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	registry := driver.NewRegistry()
	registry.Register("uncertain", func() driver.AgentDriver {
		return &trustTestDriver{GenericCLIDriver: driver.NewGenericCLIDriver(), trustID: driver.NewCodexCLIDriver().WorkspaceTrustID(),
			prepare: func(ctx context.Context, path string) error {
				if err := driver.NewCodexCLIDriver().PrepareWorkspace(ctx, path); err != nil {
					return err
				}
				return errors.New("preparation outcome uncertain")
			}}
	})
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
	card := config.IDCard{ID: "generic", Name: "generic", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, found := manager.GetSession(id)
	if !found {
		t.Fatal("session missing")
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	card.ID = "uncertain"
	card.Driver = "uncertain"
	if err := testSwitchAgent(manager, id, card, nil, nil, nil); err == nil {
		t.Fatal("expected uncertain preparation failure")
	}
	path := filepath.Join(home, ".codex/config.toml")
	valid, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(valid), snap.WorkingDir) {
		t.Fatal("fixture did not write grant")
	}
	if err := os.WriteFile(path, []byte("[broken"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveDetailed(id); !errors.Is(err, session.ErrTrustCleanup) {
		t.Fatalf("uncertain grant not retained: %v", err)
	}
	if err := os.WriteFile(path, valid, 0600); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(data), snap.WorkingDir) {
		t.Fatal("trust still present")
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestInvalidWorkspaceTrustRecordBlocksCleanup(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo)
	card := config.IDCard{ID: "generic", Name: "generic", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	original, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	for _, content := range []string{"{", `{"working_dir":"/wrong","drivers":[]}`, `{"working_dir":"/wrong","drivers":null}`} {
		if err := os.WriteFile(path, []byte(content), 0600); err != nil {
			t.Fatal(err)
		}
		if _, err := manager.RemoveDetailed(id); !errors.Is(err, session.ErrTrustCleanup) {
			t.Fatalf("invalid record accepted: %s %v", content, err)
		}
	}
	if err := os.WriteFile(path, original, 0600); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
}

//nolint:govet // Errors are scoped to test assertions.
func TestTrustIntentPersistenceFailurePrecedesPreparation(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(reviewRegistry()))
	card := config.IDCard{ID: "generic", Name: "generic", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	dir := filepath.Join(repo.Dir(), "workspace-trust")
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
	card.ID = "codex"
	card.Driver = "trust-codex"
	if err := testSwitchAgent(manager, id, card, nil, nil, nil); err == nil {
		t.Fatal("expected tracking persistence failure")
	}
	if _, err := os.Stat(filepath.Join(home, ".codex/config.toml")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("trust preparation ran: %v", err)
	}
	if err := os.Chmod(dir, 0700); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
}

//nolint:govet // Each assertion checks a separate lifecycle effect.
func TestTemporarySwitchClearsPriorDriverDeploymentDirectories(t *testing.T) {
	repo, workspaceID := workspaceValidationRepository(t)
	manager := newTestManager(t, repo.Dir(), repo)
	card := config.IDCard{ID: "a", Name: "a", Driver: "cat", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	id, err := testLaunch(manager, card, nil, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	snap, found := manager.GetSession(id)
	if !found {
		t.Fatal("session missing")
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	for _, relative := range []string{".agents/skills/old", ".claude/agents/old"} {
		dir := filepath.Join(snap.WorkingDir, relative)
		if err := os.MkdirAll(dir, 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(dir, "old.txt"), []byte("old"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	card.ID = "b"
	if err := testSwitchAgent(manager, id, card, nil, nil, nil); err != nil {
		t.Fatal(err)
	}
	for _, relative := range []string{".agents/skills/old", ".claude/agents/old"} {
		if _, err := os.Stat(filepath.Join(snap.WorkingDir, relative)); !errors.Is(err, os.ErrNotExist) {
			t.Fatalf("old deployment remains: %s: %v", relative, err)
		}
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	if err := manager.Remove(id); err != nil {
		t.Fatal(err)
	}
}
