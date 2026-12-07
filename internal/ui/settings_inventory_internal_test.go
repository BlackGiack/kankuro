package ui

import (
	"fmt"
	"strings"
	"testing"

	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

//nolint:gocognit // Exercise all manager routes and draft state together.
func TestSettingsManagersPreserveDraft(t *testing.T) {
	destinations := []ViewType{
		ViewSourceManagerPuppets,
		ViewSourceManagerWorkspaces,
		ViewSourceManagerSkills,
		ViewSourceManagerPersonas,
		ViewMCPManager,
	}
	for index, destination := range destinations {
		t.Run(string(rune('a'+index)), func(t *testing.T) {
			c, _, _, _ := newLaunchFocusCoordinatorWithRepo(t)
			c.navigateTo(ViewSettings)
			c.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
			v := c.views[ViewSettings].(*views.SettingsView)
			v.Input().SetValue("draft")
			for range 4 + index {
				c.Update(tea.KeyPressMsg{Code: tea.KeyTab})
			}
			focus := v.FocusIndex()
			_, cmd := c.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
			if cmd == nil {
				t.Fatal("missing navigation")
			}
			c.Update(cmd())
			if c.currentView != destination {
				t.Fatalf("got %v", c.currentView)
			}
			if destination == ViewMCPManager {
				c.navigateTo(ViewMCPForm)
				c.Update(messages.NavigateBackMsg{})
				if c.currentView != ViewMCPManager {
					t.Fatal("form back")
				}
			}
			c.Update(messages.NavigateBackMsg{})
			if c.currentView != ViewSettings || v.Mode() != views.SettingsModeEdit || v.FocusIndex() != focus ||
				v.Input().Value() != "draft" {
				t.Fatal("draft or focus lost")
			}
		})
	}
}

func TestSettingsInventoryRejectsStaleResponses(t *testing.T) {
	c, _, _, _ := newLaunchFocusCoordinatorWithRepo(t)
	c.navigateTo(ViewSettings)
	older := c.loadSettingsInventory()()
	newer := c.loadSettingsInventory()()
	current := newer.(messages.SettingsInventoryMsg)
	current.Puppets.Value = []contracts.SourceRow{{Path: "newer-value"}}
	c.Update(current)
	stale := older.(messages.SettingsInventoryMsg)
	stale.Puppets.Value = []contracts.SourceRow{{Path: "older-value"}}
	c.Update(stale)
	v := c.views[ViewSettings].(*views.SettingsView)
	v.SetSize(120, 36)
	if out := v.View(); !strings.Contains(out, "newer-value") || strings.Contains(out, "older-value") {
		t.Fatal("older request replaced newer inventory")
	}
	c.navigateTo(ViewDashboard)
	c.navigateTo(ViewSettings)
	stale = current
	stale.Puppets.Value = []contracts.SourceRow{{Path: "old-visit"}}
	c.Update(stale)
	if strings.Contains(v.View(), "old-visit") {
		t.Fatal("old visit replaced current inventory")
	}
}

//nolint:gocognit // Cover both manager types and draft states.
func TestSettingsRejectsStaleManagerBack(t *testing.T) {
	for _, destination := range []messages.ViewType{messages.ViewSourceManagerPuppets, messages.ViewMCPManager} {
		for _, cancel := range []bool{false, true} {
			t.Run(fmt.Sprintf("%v/cancel=%v", destination, cancel), func(t *testing.T) {
				c, _, _, _ := newLaunchFocusCoordinatorWithRepo(t)
				c.navigateTo(ViewSettings)
				c.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
				c.navigateTo(convertViewType(destination))
				_, first := c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				_, second := c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				if first == nil || second == nil {
					t.Fatal("missing back commands")
				}
				c.Update(first())
				if c.currentView != ViewSettings {
					t.Fatal("first back did not return to settings")
				}
				if cancel {
					c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				}
				c.Update(second())
				if c.currentView != ViewSettings {
					t.Fatal("stale back reopened manager")
				}
				v := c.views[ViewSettings].(*views.SettingsView)
				if cancel && v.Mode() != views.SettingsModeDisplay {
					t.Fatal("draft cancellation lost")
				}
				if !cancel && v.Mode() != views.SettingsModeEdit {
					t.Fatal("draft lost")
				}
				c.navigateTo(convertViewType(destination))
				c.Update(second())
				if c.currentView != convertViewType(destination) {
					t.Fatal("old back closed newer manager visit")
				}
			})
		}
	}
}

//nolint:gocognit // Exercise both return paths in every form state.
func TestMCPFormRejectsStaleBack(t *testing.T) {
	for _, state := range []string{"idle", "loading", "saving"} {
		for _, leaveManager := range []bool{false, true} {
			t.Run(fmt.Sprintf("%s/leave=%v", state, leaveManager), func(t *testing.T) {
				c, _, _, _ := newLaunchFocusCoordinatorWithRepo(t)
				c.navigateTo(ViewSettings)
				c.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
				c.navigateTo(ViewMCPManager)
				c.navigateTo(ViewMCPForm)
				form := c.views[ViewMCPForm].(*views.MCPForm)
				form.SetLoading(state == "loading")
				form.SetSaving(state == "saving")
				_, first := c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				_, second := c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				if first == nil || second == nil {
					t.Fatal("escape did not create back command")
				}
				c.Update(first())
				if c.currentView != ViewMCPManager {
					t.Fatal("first back did not return to manager")
				}
				if leaveManager {
					_, back := c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
					c.Update(back())
					c.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
				}
				expected := c.currentView
				c.Update(second())
				if c.currentView != expected {
					t.Fatal("stale back changed current view")
				}
				c.navigateTo(ViewMCPForm)
				c.Update(second())
				if c.currentView != ViewMCPForm {
					t.Fatal("stale back closed newer form")
				}
			})
		}
	}
}

func TestSettingsInventoryUpdatesOnExternalConfigChange(t *testing.T) {
	c, _, repo, _ := newLaunchFocusCoordinatorWithRepo(t)
	c.navigateTo(ViewSettings)
	for _, msg := range collectMsgs(c.loadSettingsInventory()) {
		c.Update(msg)
	}
	_, baseline := c.Update(c.maybeRefreshConfig()())
	for _, msg := range collectMsgs(baseline) {
		c.Update(msg)
	}
	other, err := config.NewFileRepository(repo.Dir())
	if err != nil {
		t.Fatal(err)
	}
	changes := []struct {
		want  string
		apply func() error
	}{
		{"/external/skill-new", func() error { return other.SaveSkillSources([]string{"/external/skill-new"}) }},
		{"/external/persona-new", func() error { return other.SavePersonaSources([]string{"/external/persona-new"}) }},
		{"/external/puppet-new", func() error { return other.SavePuppetSources([]string{"/external/puppet-new"}) }},
		{"/external/workspace-new", func() error {
			return other.SaveWorkspaceSources([]config.WorkspaceSource{{Path: "/external/workspace-new"}})
		}},
		{"External MCP", func() error {
			_, saveErr := other.UpsertMCP(config.MCPServer{Name: "External MCP", Command: "cmd"})
			return saveErr
		}},
	}
	for _, change := range changes {
		if changeErr := change.apply(); changeErr != nil {
			t.Fatal(changeErr)
		}
		_, refresh := c.Update(c.maybeRefreshConfig()())
		for _, msg := range collectMsgs(refresh) {
			c.Update(msg)
		}
		output := c.views[ViewSettings].(*views.SettingsView).View()
		if !strings.Contains(output, change.want) {
			t.Fatalf("inventory missing %s: %s", change.want, output)
		}
	}
}
