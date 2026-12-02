package session

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/google/uuid"
)

func TestStartupReclamationPreservesLoadedSessionCheckpoint(t *testing.T) {
	dir := t.TempDir()
	repo, repoErr := config.NewFileRepository(dir)
	if repoErr != nil {
		t.Fatal(repoErr)
	}
	id := uuid.NewString()
	working := filepath.Join(t.TempDir(), id, "workspace")
	initial := NewManager(dir, repo)
	recordToReclaim := workspaceTrustRecord{WorkingDir: working, Drivers: []string{}, Reclaimable: true}
	if err := initial.writeWorkspaceTrust(id, recordToReclaim); err != nil {
		t.Fatal(err)
	}
	record := &Data{
		SchemaVersion: sessionSchemaVersion, ID: id, DashboardID: "default",
		CardID: "card", WorkingDir: working, UseTmpWorkspace: true,
	}
	if err := saveSession(filepath.Join(dir, "sessions"), record); err != nil {
		t.Fatal(err)
	}
	initial.Shutdown()
	restored := NewManager(dir, repo)
	t.Cleanup(func() { restored.Shutdown() })
	if err := restored.LoadErrors(); err != nil {
		t.Fatal(err)
	}
	if _, found := restored.GetSession(id); !found {
		t.Fatal("session was not restored")
	}
	if _, err := os.Stat(filepath.Join(dir, "workspace-trust", id+".json")); err != nil {
		t.Fatalf("live session checkpoint reclaimed: %v", err)
	}
}

func TestIncompleteSessionLoadBlocksCheckpointReclamation(t *testing.T) {
	dir := t.TempDir()
	repo, repoErr := config.NewFileRepository(dir)
	if repoErr != nil {
		t.Fatal(repoErr)
	}
	id := uuid.NewString()
	working := filepath.Join(t.TempDir(), id, "workspace")
	initial := NewManager(dir, repo)
	recordToReclaim := workspaceTrustRecord{WorkingDir: working, Drivers: []string{}, Reclaimable: true}
	if err := initial.writeWorkspaceTrust(id, recordToReclaim); err != nil {
		t.Fatal(err)
	}
	initial.Shutdown()
	if err := os.MkdirAll(filepath.Join(dir, "sessions"), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "sessions", id+".json"), []byte("{"), 0600); err != nil {
		t.Fatal(err)
	}
	restored := NewManager(dir, repo)
	t.Cleanup(func() { restored.Shutdown() })
	if restored.LoadErrors() == nil {
		t.Fatal("expected session load error")
	}
	if err := restored.ReclaimCompletedWorkspaceTrust(); err == nil {
		t.Fatal("reclamation accepted incomplete session inventory")
	}
	if _, err := os.Stat(filepath.Join(dir, "workspace-trust", id+".json")); err != nil {
		t.Fatalf("checkpoint reclaimed with incomplete inventory: %v", err)
	}
}

func TestUnreadableSessionsDirectoryPreservesCheckpoint(t *testing.T) {
	if os.Geteuid() == 0 {
		t.Skip("permission test requires non-root")
	}
	dir := t.TempDir()
	repo, repoErr := config.NewFileRepository(dir)
	if repoErr != nil {
		t.Fatal(repoErr)
	}
	id := uuid.NewString()
	working := filepath.Join(t.TempDir(), id, "workspace")
	initial := NewManager(dir, repo)
	checkpoint := workspaceTrustRecord{WorkingDir: working, Drivers: []string{}, Reclaimable: true}
	if err := initial.writeWorkspaceTrust(id, checkpoint); err != nil {
		t.Fatal(err)
	}
	data := &Data{
		SchemaVersion: sessionSchemaVersion, ID: id, DashboardID: "default",
		CardID: "card", WorkingDir: working, UseTmpWorkspace: true,
	}
	sessionsDir := filepath.Join(dir, "sessions")
	if err := saveSession(sessionsDir, data); err != nil {
		t.Fatal(err)
	}
	initial.Shutdown()
	if err := os.Chmod(sessionsDir, 0000); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if err := os.Chmod(sessionsDir, 0700); err != nil {
			t.Error(err)
		}
	})
	if _, err := os.ReadDir(sessionsDir); err == nil {
		t.Skip("process bypasses directory permissions")
	}
	inaccessible := NewManager(dir, repo)
	t.Cleanup(func() { inaccessible.Shutdown() })
	if !errors.Is(inaccessible.LoadErrors(), os.ErrPermission) {
		t.Fatalf("unreadable sessions directory not reported: %v", inaccessible.LoadErrors())
	}
	checkpointPath := filepath.Join(dir, "workspace-trust", id+".json")
	if _, err := os.Stat(checkpointPath); err != nil {
		t.Fatalf("checkpoint reclaimed despite unreadable inventory: %v", err)
	}
	if err := os.Chmod(sessionsDir, 0700); err != nil {
		t.Fatal(err)
	}
	inaccessible.Shutdown()
	restored := NewManager(dir, repo)
	t.Cleanup(func() { restored.Shutdown() })
	if err := restored.LoadErrors(); err != nil {
		t.Fatal(err)
	}
	if _, found := restored.GetSession(id); !found {
		t.Fatal("persisted session not restored")
	}
	if _, err := os.Stat(checkpointPath); err != nil {
		t.Fatalf("restored session checkpoint missing: %v", err)
	}
}

func TestLoadSessionsMissingDirectoryIsEmpty(t *testing.T) {
	sessions, err := loadSessions(filepath.Join(t.TempDir(), "missing"))
	if err != nil || len(sessions) != 0 {
		t.Fatalf("missing directory: %v %v", sessions, err)
	}
}

//nolint:govet,gocognit // Both target cleanup outcomes and the residual retry form one scenario.
func TestIncompleteInventoryDoesNotFailTargetedDeletion(t *testing.T) {
	for _, tracked := range []bool{false, true} {
		t.Run(strconv.FormatBool(tracked), func(t *testing.T) {
			home := t.TempDir()
			t.Setenv("HOME", home)
			dir := t.TempDir()
			repo, err := config.NewFileRepository(dir)
			if err != nil {
				t.Fatal(err)
			}
			id := uuid.NewString()
			working := filepath.Join(t.TempDir(), id, "workspace")
			if err := os.MkdirAll(working, 0700); err != nil {
				t.Fatal(err)
			}
			initial := NewManager(dir, repo)
			drivers := []string{}
			if tracked {
				drivers = []string{driver.NewClaudeCodeDriver().WorkspaceTrustID()}
			}
			if err := initial.writeWorkspaceTrust(id, workspaceTrustRecord{WorkingDir: working, Drivers: drivers}); err != nil {
				t.Fatal(err)
			}
			data := &Data{
				SchemaVersion: sessionSchemaVersion, ID: id, DashboardID: "default",
				CardID: "card", WorkingDir: working, UseTmpWorkspace: true,
			}
			sessionsDir := filepath.Join(dir, "sessions")
			if err := saveSession(sessionsDir, data); err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(filepath.Join(sessionsDir, "broken.json"), []byte("{"), 0600); err != nil {
				t.Fatal(err)
			}
			initial.Shutdown()
			restored := NewManager(dir, repo)
			t.Cleanup(func() { restored.Shutdown() })
			if restored.LoadErrors() == nil {
				t.Fatal("expected startup inventory error")
			}
			if tracked {
				path := filepath.Join(home, ".claude.json")
				if err := os.WriteFile(path, []byte("{"), 0600); err != nil {
					t.Fatal(err)
				}
				if _, err := restored.RemoveDetailed(id); !errors.Is(err, ErrTrustCleanup) {
					t.Fatalf("target trust failure hidden: %v", err)
				}
				if err := os.WriteFile(path, []byte("{}"), 0600); err != nil {
					t.Fatal(err)
				}
			}
			result, err := restored.RemoveDetailed(id)
			if err != nil || !result.InMemoryRemoved || !result.SessionRecordDeleted || !result.TemporaryWorkspaceRemoved {
				t.Fatalf("target deletion: %+v %v", result, err)
			}
			record, err := restored.readWorkspaceTrust(id, working)
			if err != nil || record == nil || !record.Reclaimable || len(record.Drivers) != 0 {
				t.Fatalf("deferred checkpoint: %+v %v", record, err)
			}
			if _, err := restored.RemoveResidual(context.Background(), id, working, filepath.Dir(working), true); err != nil {
				t.Fatalf("residual cleanup: %v", err)
			}
			if _, err := os.Stat(filepath.Join(dir, "workspace-trust", id+".json")); err != nil {
				t.Fatalf("checkpoint not retained: %v", err)
			}
		})
	}
}

func TestLoadSessionsRejectsNonDirectory(t *testing.T) {
	path := filepath.Join(t.TempDir(), "sessions")
	if err := os.WriteFile(path, []byte("not a directory"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := loadSessions(path); err == nil {
		t.Fatal("non-directory session inventory was accepted")
	}
}
