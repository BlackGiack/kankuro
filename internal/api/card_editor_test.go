//nolint:testpackage // Tests exercise package-private revision and service fixtures.
package api

import (
	"reflect"
	"sync"
	"testing"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

func TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{
			DashboardID:       "default",
			Name:              "before",
			Driver:            "cat",
			WorkspaceID:       workspaceID,
			SystemInstruction: "secret",
			ReasoningEffort:   "high",
			Env:               map[string]string{"a": "b"},
		},
	)
	before, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	data, err := service.LoadCardEditor("default", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	input := contracts.UpdateCardInput{
		DashboardID:      "default",
		CardID:           card.ID,
		ExpectedRevision: data.Revision,
		Changes:          contracts.CardChanges{Name: contracts.Change[string]{Present: true, Value: "after"}},
	}
	saved, err := service.UpdateEditorCard(input)
	if err != nil {
		t.Fatal(err)
	}
	if saved.Revision == data.Revision {
		t.Fatal("revision did not change")
	}
	cards, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	got := cards[0]
	if got.Name != "after" || got.SystemInstruction != card.SystemInstruction || got.Env["a"] != "b" || got.ID != card.ID ||
		got.DashboardID != card.DashboardID ||
		!got.CreatedAt.Equal(card.CreatedAt) {
		t.Fatalf("unrelated fields changed: %+v", got)
	}
	beforeValue, afterValue := reflect.ValueOf(before[0]), reflect.ValueOf(got)
	for i := range beforeValue.NumField() {
		field := beforeValue.Type().Field(i)
		if field.Name == "Name" || field.Name == "UpdatedAt" {
			continue
		}
		if !reflect.DeepEqual(beforeValue.Field(i).Interface(), afterValue.Field(i).Interface()) {
			t.Errorf("unedited field %s changed", field.Name)
		}
	}
	if _, updateErr := service.UpdateEditorCard(input); updateErr == nil {
		t.Fatal("stale revision saved")
	}
}

func TestEditorConcurrentSavesOnlyOneSucceeds(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	card := saveCard(t, repo.FileRepository, config.IDCard{DashboardID: "default", Name: "before", Driver: "cat", WorkspaceID: workspaceID})
	data, err := service.LoadCardEditor("default", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	errs := make(chan error, 2)
	for _, name := range []string{"one", "two"} {
		wg.Add(1)
		go func(name string) {
			defer wg.Done()
			_, updateErr := service.UpdateEditorCard(
				contracts.UpdateCardInput{
					DashboardID:      "default",
					CardID:           card.ID,
					ExpectedRevision: data.Revision,
					Changes:          contracts.CardChanges{Name: contracts.Change[string]{Present: true, Value: name}},
				},
			)
			errs <- updateErr
		}(name)
	}
	wg.Wait()
	close(errs)
	success := 0
	for err := range errs {
		if err == nil {
			success++
		}
	}
	if success != 1 {
		t.Fatalf("successful saves = %d, want 1", success)
	}
}

func TestEditorExplicitClearAndHiddenFieldConflict(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{
			DashboardID:       "default",
			Name:              "before",
			Driver:            "cat",
			Model:             "model",
			ReasoningEffort:   "high",
			WorkspaceID:       workspaceID,
			UseTmpWorkspace:   true,
			DashboardControl:  true,
			AgentsMD:          "instructions",
			SkillIDs:          []string{config.BuiltinSkillMCPCLI},
			SystemInstruction: "hidden",
		},
	)
	data, err := service.LoadCardEditor("default", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	changes := contracts.CardChanges{
		Model:           contracts.Change[string]{Present: true, Value: ""},
		ReasoningEffort: contracts.Change[string]{Present: true, Value: ""},
		UseTmpWorkspace: contracts.Change[bool]{Present: true, Value: false},
		SkillIDs:        contracts.Change[[]string]{Present: true, Value: []string{}},
	}
	result, err := service.UpdateEditorCard(
		contracts.UpdateCardInput{DashboardID: "default", CardID: card.ID, ExpectedRevision: data.Revision, Changes: changes},
	)
	if err != nil || result.Status != contracts.CardSaveSucceeded {
		t.Fatalf("save: %+v %v", result, err)
	}
	cards, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	got := cards[0]
	if got.Model != "" || got.ReasoningEffort != "" || got.UseTmpWorkspace || len(got.SkillIDs) != 0 ||
		!got.DashboardControl || got.AgentsMD != "instructions" {
		t.Fatalf("presence behavior: %+v", got)
	}
	loaded, err := service.LoadCardEditor("default", card.ID)
	if err != nil {
		t.Fatal(err)
	}
	got.ReasoningEffort = "changed elsewhere"
	if _, updateErr := repo.UpdateIDCard(got); updateErr != nil {
		t.Fatal(updateErr)
	}
	conflict, err := service.UpdateEditorCard(
		contracts.UpdateCardInput{
			DashboardID:      "default",
			CardID:           card.ID,
			ExpectedRevision: loaded.Revision,
			Changes:          contracts.CardChanges{Name: contracts.Change[string]{Present: true, Value: "lost"}},
		},
	)
	if err == nil || conflict.Status != contracts.CardSaveConflict {
		t.Fatalf("hidden-field conflict: %+v %v", conflict, err)
	}
}

func TestEditorSaveResultRevisionMatchesPersistedCard(t *testing.T) {
	service, _, _, _, workspaceID := newServiceFixture(t)
	created, err := service.CreateEditorCard(
		contracts.CreateCardInput{
			DashboardID: "default",
			Values: contracts.CardValues{
				Name: "card", Driver: "cat", ReasoningEffort: "high",
				WorkspaceID: workspaceID, SubWorkspaceIDs: []string{},
			},
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	loaded, err := service.LoadCardEditor("default", created.CardID)
	if err != nil {
		t.Fatal(err)
	}
	if loaded.Values.ReasoningEffort != "high" {
		t.Fatalf("created effort = %q", loaded.Values.ReasoningEffort)
	}
	if loaded.Revision != created.Revision {
		t.Fatalf("create revision differs from persisted value: %s != %s", created.Revision, loaded.Revision)
	}
	updated, err := service.UpdateEditorCard(
		contracts.UpdateCardInput{
			DashboardID:      "default",
			CardID:           created.CardID,
			ExpectedRevision: created.Revision,
			Changes:          contracts.CardChanges{SubWorkspaceIDs: contracts.Change[[]string]{Present: true, Value: []string{}}},
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	loaded, err = service.LoadCardEditor("default", created.CardID)
	if err != nil {
		t.Fatal(err)
	}
	if loaded.Revision != updated.Revision {
		t.Fatalf("update revision differs from persisted value: %s != %s", updated.Revision, loaded.Revision)
	}
	_, err = service.UpdateEditorCard(
		contracts.UpdateCardInput{
			DashboardID:      "default",
			CardID:           created.CardID,
			ExpectedRevision: updated.Revision,
			Changes:          contracts.CardChanges{Name: contracts.Change[string]{Present: true, Value: "next"}},
		},
	)
	if err != nil {
		t.Fatalf("second update using returned revision: %v", err)
	}
}

func TestEditorSavesDuplicateSkillIDsAndCanonicalNames(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	skills := []config.Skill{
		{ID: "skill-a", Name: "format", Source: "/team/format"},
		{ID: "skill-b", Name: "format", Source: "/local/format"},
	}
	if err := repo.WriteSkillsFile(config.SkillsFile{SchemaVersion: config.SchemaVersion, Skills: skills}); err != nil {
		t.Fatal(err)
	}
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.LoadEditor(
		contracts.CardEditorData{CanEdit: true, Values: contracts.CardValues{Name: "card", Driver: "cat", WorkspaceID: workspaceID}},
	)
	e.SetChoices(service.ReadCardEditorChoices())
	e.SkillList().Select("skill-a")
	e.SkillList().Select("skill-b")
	result, err := service.CreateEditorCard(contracts.CreateCardInput{DashboardID: "default", Values: e.Draft().Values})
	if err != nil {
		t.Fatal(err)
	}
	cards, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	found := false
	for _, card := range cards {
		if card.ID == result.CardID {
			found = true
			if !reflect.DeepEqual(card.SkillIDs, []string{"skill-a", "skill-b"}) {
				t.Fatalf("saved IDs: %v", card.SkillIDs)
			}
		}
	}
	if !found {
		t.Fatal("saved card missing")
	}
	read, err := repo.ListSkills()
	if err != nil {
		t.Fatal(err)
	}
	count := 0
	for _, skill := range read {
		if skill.ID == "skill-a" || skill.ID == "skill-b" {
			count++
			if skill.Name != "format" {
				t.Fatalf("modified name: %+v", skill)
			}
		}
	}
	if count != 2 {
		t.Fatalf("skills found: %d", count)
	}
}

func TestDuplicateCardDraftCreatesIndependentCard(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	source := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{
			DashboardID:       "default",
			Name:              "source",
			Driver:            "cat",
			WorkspaceID:       workspaceID,
			Shared:            true,
			DashboardControl:  true,
			Env:               map[string]string{"secret": "value"},
			SystemInstruction: "hidden",
		},
	)
	draft, err := service.NewCardEditorFromCard("default", source.ID)
	if err != nil {
		t.Fatal(err)
	}
	if draft.CardID != "" || draft.Revision != "" || !draft.CanEdit || draft.Values.Name != "source (copy)" || !draft.Values.Shared ||
		!draft.Values.DashboardControl {
		t.Fatalf("unexpected draft: %+v", draft)
	}
	draft.Values.Name = "changed copy"
	result, err := service.CreateEditorCard(contracts.CreateCardInput{DashboardID: "default", Values: draft.Values})
	if err != nil {
		t.Fatal(err)
	}
	cards, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	if len(cards) != 2 || result.CardID == source.ID {
		t.Fatalf("unexpected cards: %+v", cards)
	}
	for _, card := range cards {
		if card.ID == source.ID && (card.Name != "source" || card.SystemInstruction != "hidden") {
			t.Fatalf("source changed: %+v", card)
		}
		if card.ID == result.CardID &&
			(card.Name != "changed copy" || card.DashboardID != "default" || !card.Shared || len(card.Env) != 0 || card.SystemInstruction != "") {
			t.Fatalf("unexpected copy: %+v", card)
		}
	}
	if _, missingErr := service.NewCardEditorFromCard("default", "missing"); missingErr == nil {
		t.Fatal("missing source accepted")
	}
}

func TestDuplicateSharedForeignCardBelongsToCurrentDashboard(t *testing.T) {
	service, repo, _, _, workspaceID := newServiceFixture(t)
	dashboard, err := repo.CreateDashboard(config.Dashboard{Name: "Consumer"})
	if err != nil {
		t.Fatal(err)
	}
	source := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{DashboardID: "default", Name: "shared", Driver: "cat", WorkspaceID: workspaceID, Shared: true},
	)
	draft, err := service.NewCardEditorFromCard(dashboard.ID, source.ID)
	if err != nil {
		t.Fatal(err)
	}
	if !draft.CanEdit || !draft.Values.Shared || draft.Values.Name != "shared (copy)" || draft.CardID != "" {
		t.Fatalf("unexpected draft: %+v", draft)
	}
	result, err := service.CreateEditorCard(contracts.CreateCardInput{DashboardID: dashboard.ID, Values: draft.Values})
	if err != nil {
		t.Fatal(err)
	}
	cards, err := repo.ListIDCards()
	if err != nil {
		t.Fatal(err)
	}
	for _, card := range cards {
		if card.ID == result.CardID {
			if card.DashboardID != dashboard.ID || !card.Shared || card.ID == source.ID {
				t.Fatalf("unexpected copy: %+v", card)
			}
			return
		}
	}
	t.Fatal("copy missing")
}
