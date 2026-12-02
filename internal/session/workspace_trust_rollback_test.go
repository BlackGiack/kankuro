package session_test

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"slices"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
)

func agyTrustedPaths(t *testing.T, home string) []string {
	t.Helper()
	data, err := os.ReadFile(filepath.Join(home, ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	var settings struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if decodeErr := json.Unmarshal(data, &settings); decodeErr != nil {
		t.Fatal(decodeErr)
	}
	return settings.Paths
}

func TestNewLaunchRestoresMissingTrustRecordBeforePreparation(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	id := "b4b96cdb-17cf-4e56-8930-2f337a744bf7"
	var working string
	copier := session.WorkspaceCopier(func(_ context.Context, _, destination string) error {
		working = destination
		if err := os.MkdirAll(destination, 0700); err != nil {
			return err
		}
		return os.Remove(filepath.Join(repo.Dir(), "workspace-trust", id+".json"))
	})
	registry := driver.NewRegistry()
	registry.Register("test-agy", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewAntigravityCLIDriver().PrepareWorkspace,
			trustID:          driver.NewAntigravityCLIDriver().WorkspaceTrustID(),
			fail:             true,
		}
	})
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry), session.Option{WorkspaceCopier: copier})
	card := config.IDCard{ID: "a", Name: "a", Driver: "test-agy", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	if _, err := testLaunchWithIDContext(manager, context.Background(), id, card, nil, nil, nil); err == nil {
		t.Fatal("expected spawn failure")
	}
	if slices.Contains(agyTrustedPaths(t, home), working) {
		t.Fatal("failed launch left trust grant")
	}
	if _, err := os.Stat(filepath.Dir(working)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("temporary root retained: %v", err)
	}
	if _, err := os.Stat(filepath.Join(repo.Dir(), "workspace-trust", id+".json")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("completed checkpoint retained: %v", err)
	}
}

//nolint:govet // Exercises failure, preservation, and recovery of both grants.
func TestFailedLaunchRejectsSiblingTrustRecord(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	id := "a1b527e1-3192-448a-8eac-a645781a123c"
	var working, sibling string
	var original []byte
	registry := driver.NewRegistry()
	registry.Register("test-agy", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewAntigravityCLIDriver().PrepareWorkspace,
			trustID:          driver.NewAntigravityCLIDriver().WorkspaceTrustID(),
			fail:             true,
			spawnCheck: func(path string) error {
				working = path
				sibling = filepath.Join(filepath.Dir(path), "other-workspace")
				if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(context.Background(), sibling); err != nil {
					return err
				}
				marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
				var err error
				original, err = os.ReadFile(marker)
				if err != nil {
					return err
				}
				forged, err := json.Marshal(struct {
					WorkingDir string   `json:"working_dir"`
					Drivers    []string `json:"drivers"`
				}{sibling, []string{"agy"}})
				if err != nil {
					return err
				}
				return os.WriteFile(marker, forged, 0600)
			}}
	})
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
	card := config.IDCard{ID: "a", Name: "a", Driver: "test-agy", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	_, err := testLaunchWithIDContext(manager, context.Background(), id, card, nil, nil, nil)
	var cleanupErr *session.TemporaryTrustCleanupError
	if !errors.As(err, &cleanupErr) || cleanupErr.WorkingDir != working {
		t.Fatalf("expected recoverable metadata error: %v", err)
	}
	if _, err := os.Stat(working); err != nil {
		t.Fatalf("workspace lost: %v", err)
	}
	paths := agyTrustedPaths(t, home)
	if !slices.Contains(paths, working) || !slices.Contains(paths, sibling) {
		t.Fatalf("unexpected trust cleanup: %v", paths)
	}
	marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	if err := os.WriteFile(marker, original, 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveResidual(context.Background(), id, working, filepath.Dir(working), true); err != nil {
		t.Fatalf("recovery cleanup: %v", err)
	}
	paths = agyTrustedPaths(t, home)
	if slices.Contains(paths, working) || !slices.Contains(paths, sibling) {
		t.Fatalf("incorrect recovered trust: %v", paths)
	}
}

//nolint:govet // Assertions check failure and retained recovery evidence.
func TestFailedLaunchRetainsWorkspaceWhenTrustRecordDisappearsAfterPreparation(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	repo, workspaceID := workspaceValidationRepository(t)
	id := "7d6a8ab2-9448-48df-a491-07b6a4561acf"
	var working string
	registry := driver.NewRegistry()
	registry.Register("test-agy", func() driver.AgentDriver {
		return &trustTestDriver{
			GenericCLIDriver: driver.NewGenericCLIDriver(),
			prepare:          driver.NewAntigravityCLIDriver().PrepareWorkspace,
			trustID:          driver.NewAntigravityCLIDriver().WorkspaceTrustID(),
			fail:             true,
			spawnCheck: func(path string) error {
				working = path
				return os.Remove(filepath.Join(repo.Dir(), "workspace-trust", id+".json"))
			}}
	})
	manager := newTestManager(t, repo.Dir(), repo, session.WithDriverRegistry(registry))
	card := config.IDCard{ID: "a", Name: "a", Driver: "test-agy", WorkspaceID: workspaceID, UseTmpWorkspace: true}
	_, err := testLaunchWithIDContext(manager, context.Background(), id, card, nil, nil, nil)
	var cleanupErr *session.TemporaryTrustCleanupError
	if !errors.As(err, &cleanupErr) || cleanupErr.WorkingDir != working {
		t.Fatalf("expected missing-record error: %v", err)
	}
	if _, err := os.Stat(working); err != nil {
		t.Fatalf("workspace lost: %v", err)
	}
	if !slices.Contains(agyTrustedPaths(t, home), working) {
		t.Fatal("trust unexpectedly removed")
	}
	// Restore a conservative record to allow the normal residual cleanup path.
	marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	record, err := json.Marshal(struct {
		WorkingDir string   `json:"working_dir"`
		Drivers    []string `json:"drivers"`
	}{working, []string{"agy"}})
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(marker, record, 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := manager.RemoveResidual(context.Background(), id, working, filepath.Dir(working), true); err != nil {
		t.Fatal(err)
	}
}
