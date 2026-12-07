package views_test

import (
	"strings"
	"testing"

	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

func TestSettingsView_New(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	if v == nil {
		t.Fatal("NewSettingsView returned nil")
	}
	if v.Mode() != views.SettingsModeDisplay {
		t.Error("should start in display mode")
	}
}

func TestSettingsView_SetSettings(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	cfg := contracts.Settings{
		IDECommand:               "code $PATH",
		ShowPersonasInCardEditor: false,
		ShowMCPsInCardEditor:     true,
	}
	v.SetSettings(cfg)

	if v.Settings() != cfg {
		t.Errorf("expected settings %+v, got %+v", cfg, v.Settings())
	}
	if v.Input().Value() != "code $PATH" {
		t.Error("input should be populated with the IDE command")
	}
}

func TestSettingsView_SwitchToEditMode(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSettings(contracts.Settings{IDECommand: "existing"})

	model, _ := v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v = model.(*views.SettingsView)

	if v.Mode() != views.SettingsModeEdit {
		t.Error("should be in edit mode after Enter")
	}
	if v.Input().Value() != "existing" {
		t.Error("input should have existing command")
	}
}

func TestSettingsView_SaveInEditMode(t *testing.T) {
	var saved contracts.Settings

	v := views.NewSettingsView(views.SettingsCallbacks{
		OnSave: func(settings contracts.Settings) tea.Cmd {
			saved = settings
			return func() tea.Msg { return nil }
		},
	})

	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Input().SetValue("vim $PATH")

	model, _ := v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v = model.(*views.SettingsView)

	if v.Mode() != views.SettingsModeDisplay {
		t.Error("should return to display mode after save")
	}
	if saved.IDECommand != "vim $PATH" {
		t.Errorf("expected saved command %q, got %q", "vim $PATH", saved.IDECommand)
	}
}

func TestSettingsView_ToggleRows(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSettings(contracts.Settings{ShowPersonasInCardEditor: true, ShowMCPsInCardEditor: true})
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})

	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	if v.FocusIndex() != 2 {
		t.Fatalf("expected focus on personas toggle, got %d", v.FocusIndex())
	}

	v.Update(tea.KeyPressMsg{Code: tea.KeySpace})
	if v.Settings().ShowPersonasInCardEditor {
		t.Error("expected personas toggle to turn off")
	}

	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.Update(tea.KeyPressMsg{Code: tea.KeySpace})
	if v.Settings().ShowMCPsInCardEditor {
		t.Error("expected MCP toggle to turn off")
	}
}

func TestSettingsView_EnterSavesFromToggleRow(t *testing.T) {
	var saved contracts.Settings

	v := views.NewSettingsView(views.SettingsCallbacks{
		OnSave: func(settings contracts.Settings) tea.Cmd {
			saved = settings
			return func() tea.Msg { return messages.ClearErrorMsg{} }
		},
	})
	v.SetSettings(contracts.Settings{
		IDECommand:               "code $PATH",
		ShowPersonasInCardEditor: true,
		ShowMCPsInCardEditor:     false,
	})

	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})

	model, _ := v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v = model.(*views.SettingsView)

	if v.Mode() != views.SettingsModeDisplay {
		t.Error("expected Enter on toggle row to save and exit edit mode")
	}
	if !saved.ShowPersonasInCardEditor {
		t.Error("expected Enter to save current toggle state without flipping it")
	}
	if saved.IDECommand != "code $PATH" {
		t.Errorf("expected IDE command to be preserved, got %q", saved.IDECommand)
	}
}

func TestSettingsView_TerminalCommandFocusSaveAndCancel(t *testing.T) {
	var saved contracts.Settings
	v := views.NewSettingsView(views.SettingsCallbacks{OnSave: func(value contracts.Settings) tea.Cmd {
		saved = value
		return nil
	}})
	v.SetSettings(contracts.Settings{IDECommand: "ide", TerminalCommand: "terminal"})
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.TerminalInput().SetValue(" xterm \"$PATH\" ")
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab, Mod: tea.ModShift})
	if v.Input().Value() != "ide" || v.TerminalInput().Value() != " xterm \"$PATH\" " {
		t.Fatalf("focus change lost command text: IDE %q terminal %q", v.Input().Value(), v.TerminalInput().Value())
	}
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	if saved.IDECommand != "ide" || saved.TerminalCommand != `xterm "$PATH"` {
		t.Fatalf("save did not preserve both commands: %+v", saved)
	}
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Input().SetValue("changed IDE")
	v.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	v.TerminalInput().SetValue("unsaved")
	v.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
	if v.TerminalInput().Value() != saved.TerminalCommand || v.Input().Value() != saved.IDECommand {
		t.Fatalf("cancel did not restore both commands: IDE %q terminal %q", v.Input().Value(), v.TerminalInput().Value())
	}
}

func TestSettingsView_LongCommandsStayWithinSize(t *testing.T) {
	command := strings.Repeat("é界\tline\n\x1b[31m", 50)
	for _, size := range []struct{ width, height int }{{80, 20}, {120, 36}} {
		v := views.NewSettingsView(views.SettingsCallbacks{})
		v.SetSettings(contracts.Settings{IDECommand: command, TerminalCommand: command})
		v.SetSize(size.width, size.height)
		assertSettingsFits(t, v, size.width, size.height, false)
		v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
		assertSettingsFits(t, v, size.width, size.height, true)
	}
}

func assertSettingsFits(t *testing.T, v *views.SettingsView, width, height int, editing bool) {
	t.Helper()
	output := v.View()
	if strings.Contains(output, "\x1b[31m") || strings.Contains(output, "\nline") {
		t.Fatal("display leaked ANSI or a command newline")
	}
	lines := strings.Split(output, "\n")
	if len(lines) > height {
		t.Errorf("%dx%d output has %d rows", width, height, len(lines))
	}
	for _, line := range lines {
		if lipgloss.Width(line) > width {
			t.Errorf("line width %d exceeds %d", lipgloss.Width(line), width)
		}
	}
	if (editing && (!strings.Contains(output, "Manage Puppet Sources") || !strings.Contains(output, "Esc=cancel"))) ||
		(!editing && !strings.Contains(output, "Puppet Sources")) {
		t.Errorf("controls/help missing from %dx%d output", width, height)
	}
}

func TestSettingsView_CancelEdit(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSettings(contracts.Settings{IDECommand: "original"})
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Input().SetValue("changed")

	model, _ := v.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
	v = model.(*views.SettingsView)

	if v.Mode() != views.SettingsModeDisplay {
		t.Error("should return to display mode on cancel")
	}
	if v.Settings().IDECommand != "original" {
		t.Error("settings should remain unchanged on cancel")
	}
}

func TestSettingsView_NavigateDashboard(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{OnBack: func() tea.Cmd {
		return func() tea.Msg {
			return messages.ScopedNavigateMsg{View: messages.ViewDashboard, DashboardID: "default", Generation: 1}
		}
	}})
	_, cmd := v.Update(tea.KeyPressMsg{Code: tea.KeyEsc})

	if cmd == nil {
		t.Fatal("expected NavigateMsg command")
	}
	msg := cmd()
	nav, ok := msg.(messages.ScopedNavigateMsg)
	if !ok {
		t.Fatalf("expected NavigateMsg, got %T", msg)
	}
	if nav.View != messages.ViewDashboard {
		t.Fatalf("expected ViewDashboard, got %v", nav.View)
	}
}

func TestSettingsView_View_DisplayMode(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSettings(contracts.Settings{
		IDECommand:               "code $PATH",
		ShowPersonasInCardEditor: true,
		ShowMCPsInCardEditor:     false,
	})
	v.SetSize(80, 24)

	view := v.View()
	if !strings.Contains(view, "Settings") {
		t.Error("should contain title")
	}
	if !strings.Contains(view, "code $PATH") {
		t.Error("should show current command")
	}
	if !strings.Contains(view, "Show Personas In Card Editor: on") {
		t.Error("should show personas status")
	}
	if !strings.Contains(view, "Show MCPs In Card Editor: off") {
		t.Error("should show MCP status")
	}
}

func TestSettingsView_View_EditMode(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	v.Input().SetValue("vim $PATH")
	v.SetSize(80, 24)

	view := v.View()
	if !strings.Contains(view, "Edit Settings") {
		t.Error("should contain edit title")
	}
	if !strings.Contains(view, "vim $PATH") {
		t.Error("should show input value")
	}
	if !strings.Contains(view, "Show Personas In Card Editor") {
		t.Error("should show personas toggle")
	}
}

func TestSettingsView_SetSize(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSize(100, 30)
	if v.Width != 100 {
		t.Errorf("expected width 100, got %d", v.Width)
	}
}

func TestSettingsEditSpacingAdaptsToHeight(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSize(120, 21)
	v.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	compact := v.View()
	v.SetSize(120, 36)
	roomy := v.View()
	if got := lipgloss.Height(roomy) - lipgloss.Height(compact); got != 4 {
		t.Fatalf("roomy layout has %d extra rows, want four", got)
	}
	lines := strings.Split(roomy, "\n")
	for _, label := range []string{"Edit Settings", "Manage MCP Servers"} {
		found := false
		for i, line := range lines {
			if strings.Contains(line, label) && i+1 < len(lines) && strings.TrimSpace(lines[i+1]) == "" {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("missing blank row after %s", label)
		}
	}
}
