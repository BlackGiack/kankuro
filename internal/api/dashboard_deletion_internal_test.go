package api

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"log/slog"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/session"
)

//nolint:govet,gocognit // This fixture exercises both sides of the pending-activation boundary.
func TestDashboardCascadeCancelsOwnedAndForeignPendingActivations(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	entered := make(chan struct{}, 2)
	copier := session.WorkspaceCopier(func(ctx context.Context, _, _ string) error {
		entered <- struct{}{}
		<-ctx.Done()
		return ctx.Err()
	})
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{WorkspaceCopier: copier})
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n  - {id: b, name: B, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0o600); err != nil {
		t.Fatal(err)
	}
	owned := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{Name: "owned", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", Shared: true, UseTmpWorkspace: true},
	)
	foreign := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{Name: "foreign", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "b", Shared: true, UseTmpWorkspace: true},
	)
	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()
	results := make(chan error, 2)
	go func() { _, err := launchSessionForTest(ctx, service, "a", foreign.ID); results <- err }()
	go func() { _, err := launchSessionForTest(ctx, service, "b", owned.ID); results <- err }()
	for range 2 {
		select {
		case <-entered:
		case <-ctx.Done():
			t.Fatal("pending activations did not start")
		}
	}
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil || !preflight.RequiresForeignConfirmation || len(preflight.Manifest.Pending) != 2 {
		t.Fatalf("preflight: %+v, %v", preflight, err)
	}
	for _, name := range []string{".codex/config.toml", ".claude.json", ".gemini/antigravity-cli/settings.json"} {
		path := filepath.Join(home, name)
		if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(path, []byte("{"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	result, err := service.ConfirmDashboardDeletion(ctx, "a", preflight.Token, true)
	if err != nil || result.State != "deleted" {
		t.Fatalf("cascade: %+v, %v", result, err)
	}
	for _, pending := range preflight.Manifest.Pending {
		marker := filepath.Join(repo.Dir(), "workspace-trust", pending.SessionID+".json")
		if _, statErr := os.Stat(marker); !os.IsNotExist(statErr) {
			t.Fatalf("checkpoint not retired: %v", statErr)
		}
	}
	for range 2 {
		if err := <-results; err == nil {
			t.Fatal("pending activation was not cancelled")
		}
	}
	if len(manager.List()) != 0 {
		t.Fatal("pending activation was published")
	}
	cards, err := repo.ListIDCards()
	if err != nil || len(cards) != 1 || cards[0].ID != foreign.ID {
		t.Fatalf("foreign card: %+v, %v", cards, err)
	}
}

type failingDashboardSaveRepository struct {
	*testRepository

	failRemoved bool
	failCard    bool
}

func (r *failingDashboardSaveRepository) SaveDashboardDeletion(manifest config.DashboardDeletion) error {
	if r.failRemoved {
		for _, item := range manifest.Sessions {
			if item.Removed {
				return errors.New("injected manifest write failure")
			}
		}
	}
	if r.failCard {
		for _, item := range manifest.Cards {
			if item.Deleted {
				return errors.New("injected later cascade failure")
			}
		}
	}
	return r.FileRepository.SaveDashboardDeletion(manifest)
}

func TestDashboardCascadeRetriesAfterSessionRowWasRemoved(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	_, repo, manager, _, workspaceID := newServiceFixture(t)
	if err := os.WriteFile(
		filepath.Join(repo.Dir(), config.DashboardsFilename),
		[]byte("schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n"),
		0o600,
	); err != nil {
		t.Fatal(err)
	}
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{Name: "card", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", UseTmpWorkspace: true},
	)
	failing := &failingDashboardSaveRepository{testRepository: repo, failRemoved: true}
	service := New(failing, manager)
	id, err := launchSessionForTest(context.Background(), service, "a", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, false)
	if err == nil || result.State != "deleting" {
		t.Fatalf("injected failure: %+v, %v", result, err)
	}
	if _, exists := manager.GetSession(id); exists {
		t.Fatal("session row should already have been removed")
	}
	manifests, err := repo.ListDashboardDeletions()
	if err != nil || len(manifests) != 1 || manifests[0].Sessions[0].Removed {
		t.Fatalf("durable manifest: %+v, %v", manifests, err)
	}
	if writeErr := os.WriteFile(filepath.Join(home, ".claude.json"), []byte("{"), 0600); writeErr != nil {
		t.Fatal(writeErr)
	}
	failing.failRemoved = false
	result, err = service.RetryDashboardDeletion(context.Background(), "a")
	if err != nil || result.State != "deleted" {
		t.Fatalf("retry: %+v, %v", result, err)
	}
}

//nolint:govet // The fixture exercises a restart after the durable intent boundary.
func TestDashboardCascadeResumesAfterRestart(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n  - {id: b, name: B, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0o600); err != nil {
		t.Fatal(err)
	}
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{Name: "shared", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", Shared: true, UseTmpWorkspace: true},
	)
	idA, err := launchSessionForTest(context.Background(), service, "a", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	idB, err := launchSessionForTest(context.Background(), service, "b", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	block, err := manager.ReserveDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, true)
	block()
	if err == nil || result.State != "deleting" {
		t.Fatalf("intent boundary: %+v, %v", result, err)
	}
	if _, err := launchSessionForTest(context.Background(), service, "b", card.ID); err == nil {
		t.Fatal("deleting owner's card remained launchable")
	}
	manager.Shutdown()
	reloaded := session.NewManager(repo.Dir(), repo, session.Option{ImmediateStartup: true})
	t.Cleanup(func() { reloaded.Shutdown() })
	resumed := New(repo, reloaded)
	result, err = resumed.RetryDashboardDeletion(context.Background(), "a")
	if err != nil || result.State != "deleted" {
		t.Fatalf("resume: %+v, %v", result, err)
	}
	if _, exists := reloaded.GetSession(idA); exists {
		t.Fatal("owned session survived restart cleanup")
	}
	if item, exists := reloaded.GetSession(idB); !exists || item.DashboardID != "b" || item.CardID != card.ID {
		t.Fatalf("foreign session: %+v, %v", item, exists)
	}
	if _, err := resumed.RetryDashboardDeletion(context.Background(), "a"); err != nil {
		t.Fatalf("completed retry: %v", err)
	}
}

//nolint:govet // One scenario checks the cross-dashboard cascade and restart boundary.
func TestDashboardCascadeDeletesOwnedSharedCardsAndPreservesForeignSession(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n  - {id: b, name: B, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0o600); err != nil {
		t.Fatal(err)
	}
	shared := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{Name: "shared", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", Shared: true, UseTmpWorkspace: true},
	)
	owned := saveCard(t, repo.FileRepository, config.IDCard{Name: "owned", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a"})
	foreign := saveCard(t, repo.FileRepository, config.IDCard{Name: "foreign", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "b"})
	idA, err := launchSessionForTest(context.Background(), service, "a", shared.ID)
	if err != nil {
		t.Fatal(err)
	}
	idB, err := launchSessionForTest(context.Background(), service, "b", shared.ID)
	if err != nil {
		t.Fatal(err)
	}
	beforeA, _ := manager.GetSession(idA)
	beforeB, _ := manager.GetSession(idB)
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil || !preflight.RequiresForeignConfirmation {
		t.Fatalf("preflight: %+v, %v", preflight, err)
	}
	if _, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, false); err == nil {
		t.Fatal("foreign references accepted without confirmation")
	}
	if _, exists := manager.GetSession(idA); !exists {
		t.Fatal("unconfirmed deletion removed a session")
	}
	result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, true)
	if err != nil || result.State != "deleted" {
		t.Fatalf("cascade: %+v, %v", result, err)
	}
	if _, exists := manager.GetSession(idA); exists {
		t.Fatal("owned session survived")
	}
	remaining, exists := manager.GetSession(idB)
	if !exists || remaining.Status == session.StatusTerminated || remaining.CardID != shared.ID {
		t.Fatalf("foreign session: %+v, %v", remaining, exists)
	}
	if _, err := os.Stat(filepath.Dir(beforeA.WorkingDir)); !os.IsNotExist(err) {
		t.Fatalf("owned workspace remains: %v", err)
	}
	if _, err := os.Stat(beforeB.WorkingDir); err != nil {
		t.Fatalf("foreign workspace lost: %v", err)
	}
	cards, err := repo.ListIDCards()
	if err != nil || len(cards) != 1 || cards[0].ID != foreign.ID {
		t.Fatalf("remaining cards: %+v, %v (removed %s)", cards, err, owned.ID)
	}
	manager.Shutdown()
	reloaded := session.NewManager(repo.Dir(), repo, session.Option{ImmediateStartup: true})
	t.Cleanup(func() { reloaded.Shutdown() })
	reloadedService := New(repo, reloaded)
	restored, exists := reloaded.GetSession(idB)
	if !exists || restored.DashboardID != "b" || restored.CardID != shared.ID || restored.WorkingDir != beforeB.WorkingDir {
		t.Fatalf("restored foreign session: %+v, %v", restored, exists)
	}
	if err := reloadedService.RelaunchInDashboard(context.Background(), "b", idB, session.ConversationChoice{New: true}); err == nil {
		t.Fatal("deleted card relaunched")
	}
	if err := reloadedService.SwitchInDashboard(
		context.Background(),
		"b",
		idB,
		foreign.ID,
		session.ConversationChoice{New: true},
	); err != nil {
		t.Fatal(err)
	}
}

func TestDashboardCascadeRetryAfterLaterStepPreservesTrustCheckpoint(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	_, repo, manager, _, workspaceID := newServiceFixture(t)
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0600); err != nil {
		t.Fatal(err)
	}
	card := saveCard(t, repo.FileRepository, config.IDCard{
		Name: "card", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", UseTmpWorkspace: true,
	})
	failing := &failingDashboardSaveRepository{testRepository: repo, failCard: true}
	service := New(failing, manager)
	id, err := launchSessionForTest(context.Background(), service, "a", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, false)
	if err == nil || result.State != "deleting" {
		t.Fatalf("expected later failure: %+v %v", result, err)
	}
	if _, found := manager.GetSession(id); found {
		t.Fatal("session still present")
	}
	if writeErr := os.WriteFile(filepath.Join(home, ".claude.json"), []byte("{"), 0600); writeErr != nil {
		t.Fatal(writeErr)
	}
	failing.failCard = false
	result, err = service.RetryDashboardDeletion(context.Background(), "a")
	if err != nil || result.State != "deleted" {
		t.Fatalf("retry: %+v %v", result, err)
	}
	marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
	if _, statErr := os.Stat(marker); !os.IsNotExist(statErr) {
		t.Fatalf("checkpoint not retired: %v", statErr)
	}
}

//nolint:govet,gocognit // Two durable cascades share the same pending workspace identities.
func TestOverlappingDashboardCascadesRetainSharedCheckpoints(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	entered := make(chan struct{}, 2)
	copier := session.WorkspaceCopier(func(ctx context.Context, _, _ string) error {
		entered <- struct{}{}
		<-ctx.Done()
		return ctx.Err()
	})
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{WorkspaceCopier: copier})
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n  - {id: b, name: B, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0600); err != nil {
		t.Fatal(err)
	}
	a := saveCard(t, repo.FileRepository, config.IDCard{
		Name: "a", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", Shared: true, UseTmpWorkspace: true,
	})
	b := saveCard(t, repo.FileRepository, config.IDCard{
		Name: "b", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "b", Shared: true, UseTmpWorkspace: true,
	})
	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()
	launches := make(chan error, 2)
	go func() { _, err := launchSessionForTest(ctx, service, "a", b.ID); launches <- err }()
	go func() { _, err := launchSessionForTest(ctx, service, "b", a.ID); launches <- err }()
	for range 2 {
		select {
		case <-entered:
		case <-ctx.Done():
			t.Fatal("copy did not start")
		}
	}
	first, err := service.PreflightDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	second, err := service.PreflightDashboardDeletion("b")
	if err != nil {
		t.Fatal(err)
	}
	if len(first.Manifest.Pending) != 2 || len(second.Manifest.Pending) != 2 {
		t.Fatalf("missing shared pending references: %+v %+v", first.Manifest.Pending, second.Manifest.Pending)
	}
	if err := repo.BeginDashboardDeletion(first.Manifest); err != nil {
		t.Fatal(err)
	}
	if err := repo.BeginDashboardDeletion(second.Manifest); err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{".codex/config.toml", ".claude.json", ".gemini/antigravity-cli/settings.json"} {
		path := filepath.Join(home, name)
		if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(path, []byte("{"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	result, err := service.RetryDashboardDeletion(ctx, "a")
	if err != nil || result.State != config.CardDeleted {
		t.Fatalf("first cascade: %+v %v", result, err)
	}
	for _, pending := range second.Manifest.Pending {
		if _, err := os.Stat(filepath.Join(repo.Dir(), "workspace-trust", pending.SessionID+".json")); err != nil {
			t.Fatalf("shared checkpoint lost: %v", err)
		}
	}
	manager.Shutdown()
	manager = session.NewManager(repo.Dir(), repo, session.Option{ImmediateStartup: true})
	t.Cleanup(func() { manager.Shutdown() })
	if loadErr := manager.LoadErrors(); loadErr != nil {
		t.Fatal(loadErr)
	}
	for _, pending := range second.Manifest.Pending {
		if _, statErr := os.Stat(filepath.Join(repo.Dir(), "workspace-trust", pending.SessionID+".json")); statErr != nil {
			t.Fatalf("startup reclaimed referenced checkpoint: %v", statErr)
		}
	}
	service = New(repo, manager)
	result, err = service.RetryDashboardDeletion(ctx, "b")
	if err != nil || result.State != config.CardDeleted {
		t.Fatalf("second cascade: %+v %v", result, err)
	}
	for range 2 {
		if err := <-launches; err == nil {
			t.Fatal("launch succeeded")
		}
	}
	for _, pending := range second.Manifest.Pending {
		if _, err := os.Stat(filepath.Join(repo.Dir(), "workspace-trust", pending.SessionID+".json")); !errors.Is(err, os.ErrNotExist) {
			t.Fatalf("checkpoint not reclaimed: %v", err)
		}
	}
}

type finalizeCheckpointFaultRepository struct {
	*testRepository

	failAfterFinalize bool
	denyRetirement    bool
}

func (r *finalizeCheckpointFaultRepository) FinalizeDashboardDeletion(id string) error {
	if err := r.FileRepository.FinalizeDashboardDeletion(id); err != nil {
		return err
	}
	if r.denyRetirement {
		if err := os.Chmod(filepath.Join(r.Dir(), "workspace-trust"), 0500); err != nil {
			return err
		}
	}
	if r.failAfterFinalize {
		return errors.New("simulated interruption after finalization")
	}
	return nil
}

//nolint:govet,gocognit // Exercises durable retirement after both reported failure and restart window.
func TestDashboardFinalizedCheckpointRetirementCanRetry(t *testing.T) {
	for _, mode := range []string{"permission", "restart"} {
		t.Run(mode, func(t *testing.T) {
			if mode == "permission" && os.Geteuid() == 0 {
				t.Skip("permission test requires non-root")
			}
			home := t.TempDir()
			t.Setenv("HOME", home)
			var logs bytes.Buffer
			logger := slog.New(slog.NewTextHandler(&logs, nil))
			_, repo, manager, _, workspaceID := newServiceFixture(t, session.WithLogger(logger))
			dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n"
			if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0600); err != nil {
				t.Fatal(err)
			}
			card := saveCard(t, repo.FileRepository, config.IDCard{
				Name: "card", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", UseTmpWorkspace: true,
			})
			fault := &finalizeCheckpointFaultRepository{
				testRepository: repo, denyRetirement: mode == "permission", failAfterFinalize: mode == "restart",
			}
			service := New(fault, manager)
			id, err := launchSessionForTest(context.Background(), service, "a", card.ID)
			if err != nil {
				t.Fatal(err)
			}
			preflight, err := service.PreflightDashboardDeletion("a")
			if err != nil {
				t.Fatal(err)
			}
			result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, false)
			if err == nil {
				t.Fatalf("expected injected post-finalization failure: %+v", result)
			}
			if mode == "permission" && result.State != config.CardDeleted {
				t.Fatalf("dashboard state: %+v", result)
			}
			marker := filepath.Join(repo.Dir(), "workspace-trust", id+".json")
			if _, err := os.Stat(marker); err != nil {
				t.Fatalf("checkpoint missing before retry: %v", err)
			}
			if mode == "permission" {
				if err := os.Chmod(filepath.Dir(marker), 0700); err != nil {
					t.Fatal(err)
				}
			}
			unrelated := filepath.Join(repo.Dir(), "workspace-trust", "unrelated.json")
			if err := os.WriteFile(unrelated, []byte("{"), 0600); err != nil {
				t.Fatal(err)
			}
			fault.denyRetirement = false
			fault.failAfterFinalize = false
			if mode == "restart" {
				manager.Shutdown()
				manager = session.NewManager(repo.Dir(), repo, session.Option{ImmediateStartup: true})
				t.Cleanup(func() { manager.Shutdown() })
				if loadErr := manager.LoadErrors(); loadErr == nil || !strings.Contains(loadErr.Error(), "workspace trust") {
					t.Fatalf("unrelated recovery problem not reported: %v", loadErr)
				}
				if _, statErr := os.Stat(marker); !errors.Is(statErr, os.ErrNotExist) {
					t.Fatalf("normal startup did not reclaim checkpoint: %v", statErr)
				}
				if raw, readErr := os.ReadFile(unrelated); readErr != nil || string(raw) != "{" {
					t.Fatalf("invalid checkpoint changed: %q %v", raw, readErr)
				}
				_ = New(fault, manager)
				return
			}
			result, err = service.RetryDashboardDeletion(context.Background(), "a")
			if err != nil || result.State != config.CardDeleted {
				t.Fatalf("retry: %+v %v", result, err)
			}
			if _, err := os.Stat(marker); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("checkpoint not reclaimed: %v", err)
			}
			if !strings.Contains(logs.String(), "workspace trust checkpoint reclamation failed") {
				t.Fatalf("unrelated failure not logged: %s", logs.String())
			}
			if raw, readErr := os.ReadFile(unrelated); readErr != nil || string(raw) != "{" {
				t.Fatalf("invalid checkpoint changed: %q %v", raw, readErr)
			}
		})
	}
}

//nolint:govet // A legacy relative path survives manifest replay after an injected save failure.
func TestDashboardLegacyRelativeWorkspaceRetry(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	_, repo, manager, _, workspaceID := newServiceFixture(t)
	dashboards := "schema_version: 1\ndashboards:\n  - {id: a, name: A, state: active}\n"
	if err := os.WriteFile(filepath.Join(repo.Dir(), config.DashboardsFilename), []byte(dashboards), 0600); err != nil {
		t.Fatal(err)
	}
	card := saveCard(t, repo.FileRepository, config.IDCard{
		Name: "card", Driver: "cat", WorkspaceID: workspaceID, DashboardID: "a", UseTmpWorkspace: true,
	})
	service := New(repo, manager)
	id, err := launchSessionForTest(context.Background(), service, "a", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	if err := manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	snapshot, found := manager.GetSession(id)
	if !found {
		t.Fatal("session missing")
	}
	manager.Shutdown()
	cwd, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	relative, err := filepath.Rel(cwd, snapshot.WorkingDir)
	if err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(repo.Dir(), "sessions", id+".json")
	raw, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	var record map[string]json.RawMessage
	if err := json.Unmarshal(raw, &record); err != nil {
		t.Fatal(err)
	}
	encoded, err := json.Marshal(relative)
	if err != nil {
		t.Fatal(err)
	}
	record["working_dir"] = encoded
	raw, err = json.Marshal(record)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, raw, 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Remove(filepath.Join(repo.Dir(), "workspace-trust", id+".json")); err != nil {
		t.Fatal(err)
	}
	manager = session.NewManager(repo.Dir(), repo, session.Option{ImmediateStartup: true})
	t.Cleanup(func() { manager.Shutdown() })
	fault := &failingDashboardSaveRepository{testRepository: repo, failRemoved: true}
	service = New(fault, manager)
	preflight, err := service.PreflightDashboardDeletion("a")
	if err != nil {
		t.Fatal(err)
	}
	result, err := service.ConfirmDashboardDeletion(context.Background(), "a", preflight.Token, false)
	if err == nil || result.State != config.CardDeleting {
		t.Fatalf("expected manifest failure: %+v %v", result, err)
	}
	if err := os.WriteFile(filepath.Join(home, ".claude.json"), []byte("{"), 0600); err != nil {
		t.Fatal(err)
	}
	fault.failRemoved = false
	result, err = service.RetryDashboardDeletion(context.Background(), "a")
	if err != nil || result.State != config.CardDeleted {
		t.Fatalf("retry failed: %+v %v", result, err)
	}
}
