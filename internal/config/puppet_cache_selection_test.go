//nolint:gocognit,govet // This scenario verifies saved references across a winner change.
package config_test

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/models"
)

func TestPuppetCachePreservesSavedSelectionsAcrossWinnerRemoval(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	source := t.TempDir()
	png, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	textPath := filepath.Join(source, "fox.puppet")
	if err := os.WriteFile(textPath, []byte("fox"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(source, "fox.png"), png, 0600); err != nil {
		t.Fatal(err)
	}
	if err := repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err := repo.SyncPuppetsFromSources(); err == nil || !strings.Contains(err.Error(), "duplicate") {
		t.Fatalf("missing warning: %v", err)
	}
	options := func() []models.PuppetOption {
		list, listErr := repo.ListPuppets()
		if listErr != nil {
			t.Fatal(listErr)
		}
		result := make([]models.PuppetOption, 0, len(list))
		for _, p := range list {
			result = append(result, models.PuppetOption{ID: p.ID, Name: p.Name})
		}
		return result
	}
	before := options()
	selected := models.PuppetOptionIndex(before, "fox")
	if selected < 0 {
		t.Fatal("missing winner")
	}
	textID := before[selected].ID
	if err := repo.SaveWorkspaceSources([]config.WorkspaceSource{{Path: t.TempDir(), IsRoot: false}}); err != nil {
		t.Fatal(err)
	}
	workspaces, err := repo.ListWorkspaces()
	if err != nil || len(workspaces) == 0 {
		t.Fatalf("workspaces: %v", err)
	}
	for _, card := range []config.IDCard{
		{Name: "id", Driver: "cat", DashboardID: "default", WorkspaceID: workspaces[0].ID, Puppet: textID},
		{Name: "legacy", Driver: "cat", DashboardID: "default", WorkspaceID: workspaces[0].ID, Puppet: "fox"},
	} {
		if _, err := repo.CreateIDCard(card); err != nil {
			t.Fatal(err)
		}
	}
	cardsBefore, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Remove(textPath); err != nil {
		t.Fatal(err)
	}
	if err := repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	after := options()
	legacy := models.PuppetOptionIndex(after, "fox")
	if legacy < 0 || after[legacy].ID == textID || models.PuppetOptionIndex(after, textID) != -1 {
		t.Fatal("incorrect selection after winner removal")
	}
	cardsAfter, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	if len(cardsAfter) != 2 || cardsAfter[0].Puppet != cardsBefore[0].Puppet || cardsAfter[1].Puppet != cardsBefore[1].Puppet {
		t.Fatal("saved references changed")
	}
}
