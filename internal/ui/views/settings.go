package views

import (
	"fmt"
	"image/color"
	"strings"

	"charm.land/bubbles/v2/textinput"
	"charm.land/bubbles/v2/viewport"
	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
)

const (
	settingsBoxPadding               = 2
	settingsMaxBoxWidth              = 80
	settingsBorderColumns            = 2
	settingsWidthNumerator           = 9
	settingsWidthDenominator         = 10
	settingsExplanationWide          = 40
	settingsInventoryHorizontalInset = 6
	settingsInventoryVerticalInset   = 10
	settingsFrameWidthInset          = 2
)

type SettingsMode int

const (
	SettingsModeDisplay SettingsMode = iota
	SettingsModeEdit
)

const (
	settingsFocusIDECommand = iota
	settingsFocusTerminalCommand
	settingsFocusPersonas
	settingsFocusMCPs
	settingsFocusPuppetSources
	settingsFocusWorkspaceSources
	settingsFocusSkillSources
	settingsFocusPersonaSources
	settingsFocusMCPServers
	settingsFocusCount
)

type SettingsCallbacks struct {
	OnSave        func(settings contracts.Settings) tea.Cmd
	SavePending   func() bool
	ReadPending   func() bool
	OnOpenManager func(messages.ViewType) tea.Cmd
	OnBack        func() tea.Cmd
}

type inventorySection struct {
	rows   []string
	loaded bool
	failed bool
}

type SettingsView struct {
	component.Base

	mode                                                  SettingsMode
	focus                                                 int
	input                                                 textinput.Model
	terminalInput                                         textinput.Model
	settings                                              contracts.Settings
	baseline                                              contracts.Settings
	ideEdited, terminalEdited, personasEdited, mcpsEdited bool
	callbacks                                             SettingsCallbacks
	draftID                                               uint64
	saving                                                bool
	readBlocked                                           bool
	saveBlocked                                           bool
	inventory                                             [5]inventorySection
	viewport                                              viewport.Model
}

func NewSettingsView(callbacks SettingsCallbacks) *SettingsView {
	input := textinput.New()
	input.Placeholder = "e.g. code $PATH"
	input.SetWidth(defaultInputWidth)
	terminalInput := textinput.New()
	terminalInput.Placeholder = "e.g. xterm -e sh -lc 'cd \"$PATH\" && exec $SHELL'"
	terminalInput.SetWidth(defaultInputWidth)

	return &SettingsView{
		mode:          SettingsModeDisplay,
		input:         input,
		terminalInput: terminalInput,
		settings:      contracts.Settings{},
		callbacks:     callbacks,
		viewport:      viewport.New(),
	}
}

func (s *SettingsView) SetSettings(cfg contracts.Settings) {
	s.settings = cfg
	s.baseline = cfg
	s.input.SetValue(cfg.IDECommand)
	s.terminalInput.SetValue(cfg.TerminalCommand)
}

// ApplyLoadedSettings updates the baseline while preserving fields edited in the current draft.
func (s *SettingsView) ApplyLoadedSettings(cfg contracts.Settings) {
	if s.mode != SettingsModeEdit {
		s.SetSettings(cfg)
		return
	}
	if !s.ideEdited && s.input.Value() == s.baseline.IDECommand {
		s.input.SetValue(cfg.IDECommand)
	}
	if !s.terminalEdited && s.terminalInput.Value() == s.baseline.TerminalCommand {
		s.terminalInput.SetValue(cfg.TerminalCommand)
	}
	if !s.personasEdited {
		s.settings.ShowPersonasInCardEditor = cfg.ShowPersonasInCardEditor
	}
	if !s.mcpsEdited {
		s.settings.ShowMCPsInCardEditor = cfg.ShowMCPsInCardEditor
	}
	s.baseline = cfg
}

func (s *SettingsView) Settings() contracts.Settings {
	return s.settings
}

func (s *SettingsView) Mode() SettingsMode {
	return s.mode
}

func (s *SettingsView) Input() *textinput.Model {
	return &s.input
}

func (s *SettingsView) TerminalInput() *textinput.Model { return &s.terminalInput }

func (s *SettingsView) FocusIndex() int {
	return s.focus
}

func (s *SettingsView) Init() tea.Cmd {
	s.saving = false
	s.saveBlocked = false
	s.readBlocked = false
	return nil
}

func (s *SettingsView) DraftID() uint64 { return s.draftID }
func (s *SettingsView) SaveFinished() {
	s.saving = false
	s.saveBlocked = false
}

func (s *SettingsView) ReadFinished() { s.readBlocked = false }

func (s *SettingsView) SetData(_ messages.DataLoadedMsg) {}

func (s *SettingsView) Update(msg tea.Msg) (component.Model, tea.Cmd) {
	if s.mode == SettingsModeEdit {
		return s.updateEdit(msg)
	}
	return s.updateDisplay(msg)
}

func (s *SettingsView) updateDisplay(msg tea.Msg) (component.Model, tea.Cmd) {
	keyMsg, ok := msg.(tea.KeyPressMsg)
	if !ok {
		return s, nil
	}

	if keyMsg.String() == keyCtrlC {
		return s, tea.Quit
	}

	switch keyMsg.Code {
	case tea.KeyEsc:
		if s.callbacks.OnBack != nil {
			return s, s.callbacks.OnBack()
		}
		return s, nil
	case tea.KeyEnter:
		if s.saving {
			return s, nil
		}
		s.startEdit()
		return s, nil
	default:
		if len(keyMsg.Text) > 0 && keyMsg.String() == "e" {
			if s.saving {
				return s, nil
			}
			s.startEdit()
			return s, nil
		}
	}

	var cmd tea.Cmd
	s.viewport, cmd = s.viewport.Update(msg)
	return s, cmd
}

func (s *SettingsView) updateEdit(msg tea.Msg) (component.Model, tea.Cmd) {
	var cmd tea.Cmd
	oldIDE, oldTerminal := s.input.Value(), s.terminalInput.Value()
	switch s.focus {
	case settingsFocusIDECommand:
		s.input, cmd = s.input.Update(msg)
	case settingsFocusTerminalCommand:
		s.terminalInput, cmd = s.terminalInput.Update(msg)
	}

	s.ideEdited = s.ideEdited || s.input.Value() != oldIDE
	s.terminalEdited = s.terminalEdited || s.terminalInput.Value() != oldTerminal
	keyMsg, ok := msg.(tea.KeyPressMsg)
	if !ok {
		return s, cmd
	}

	if keyMsg.String() == keyCtrlC {
		return s, tea.Quit
	}

	if keyMsg.String() == keyShiftTab {
		s.focus = (s.focus - 1 + settingsFocusCount) % settingsFocusCount
		s.syncFocus()
		return s, nil
	}

	switch keyMsg.Code {
	case tea.KeyEsc:
		s.mode = SettingsModeDisplay
		s.readBlocked = false
		s.settings = s.baseline
		s.input.Blur()
		s.terminalInput.Blur()
		s.input.SetValue(s.settings.IDECommand)
		s.terminalInput.SetValue(s.settings.TerminalCommand)
		return s, nil
	case tea.KeyTab, tea.KeyDown:
		s.focus = (s.focus + 1) % settingsFocusCount
		s.syncFocus()
		return s, nil
	case tea.KeyUp:
		s.focus = (s.focus - 1 + settingsFocusCount) % settingsFocusCount
		s.syncFocus()
		return s, nil
	case tea.KeySpace:
		return s.handleEditSpace()
	case tea.KeyEnter:
		return s.handleEditEnter()
	}

	return s, cmd
}

func (s *SettingsView) handleEditSpace() (component.Model, tea.Cmd) {
	switch s.focus {
	case settingsFocusPersonas:
		s.personasEdited = true
		s.settings.ShowPersonasInCardEditor = !s.settings.ShowPersonasInCardEditor
		return s, nil
	case settingsFocusMCPs:
		s.mcpsEdited = true
		s.settings.ShowMCPsInCardEditor = !s.settings.ShowMCPsInCardEditor
		return s, nil
	default:
		if s.focus >= settingsFocusPuppetSources {
			return s.openManager()
		}
	}
	return s, nil
}

func (s *SettingsView) handleEditEnter() (component.Model, tea.Cmd) {
	if s.focus >= settingsFocusPuppetSources {
		return s.openManager()
	}
	if s.callbacks.ReadPending != nil && s.callbacks.ReadPending() {
		s.readBlocked = true
		return s, nil
	}
	if s.callbacks.SavePending != nil && s.callbacks.SavePending() {
		s.saveBlocked = true
		return s, nil
	}
	s.saveBlocked = false
	s.readBlocked = false
	s.settings.IDECommand = strings.TrimSpace(s.input.Value())
	s.settings.TerminalCommand = strings.TrimSpace(s.terminalInput.Value())
	s.input.Blur()
	s.terminalInput.Blur()
	s.mode = SettingsModeDisplay
	if s.callbacks.OnSave != nil {
		cmd := s.callbacks.OnSave(s.settings)
		if cmd == nil {
			s.baseline = s.settings
		}
		s.saving = cmd != nil
		return s, cmd
	}
	return s, nil
}

func (s *SettingsView) openManager() (component.Model, tea.Cmd) {
	destinations := []messages.ViewType{
		messages.ViewSourceManagerPuppets,
		messages.ViewSourceManagerWorkspaces,
		messages.ViewSourceManagerSkills,
		messages.ViewSourceManagerPersonas,
		messages.ViewMCPManager,
	}
	if s.callbacks.OnOpenManager != nil {
		return s, s.callbacks.OnOpenManager(destinations[s.focus-settingsFocusPuppetSources])
	}
	return s, nil
}

func (s *SettingsView) ApplyInventory(m messages.SettingsInventoryMsg) {
	results := []contracts.ReadResult[[]contracts.SourceRow]{m.Puppets, m.Workspaces, m.Skills, m.Personas}
	for i, result := range results {
		section := &s.inventory[i]
		section.failed = result.Err != nil
		if result.Err == nil {
			section.loaded = true
			section.rows = nil
			for _, row := range result.Value {
				label := row.Path
				if row.IsRoot {
					label += " (root)"
				}
				section.rows = append(section.rows, label)
			}
		}
	}
	section := &s.inventory[4]
	section.failed = m.MCPs.Err != nil
	if m.MCPs.Err == nil {
		section.loaded = true
		section.rows = nil
		for _, row := range m.MCPs.Value {
			label := row.Name
			if row.Builtin {
				label += " (built-in)"
			}
			section.rows = append(section.rows, label)
		}
	}
	s.updateInventory()
}

//nolint:gocognit // Render independent section states and wrapped entries in display order.
func (s *SettingsView) updateInventory() {
	labels := []string{"Puppet Sources", "Workspace Sources", "Skill Sources", "Persona Sources", "MCP Servers"}
	width := max(1, s.Width-settingsInventoryHorizontalInset)
	var lines []string
	for i, section := range s.inventory {
		if i > 0 {
			lines = append(lines, "")
		}
		rows := section.rows
		if !section.loaded {
			if section.failed {
				rows = []string{"Unavailable"}
			} else {
				rows = []string{"Loading…"}
			}
		} else if len(rows) == 0 {
			rows = []string{"(none)"}
		}
		for j, row := range rows {
			prefix := "  "
			if j == 0 {
				prefix = labels[i] + ": "
			}
			wrapped := strings.Split(ansi.Hardwrap(components.DisplayText(row), max(1, width-lipgloss.Width(prefix)), true), "\n")
			lines = append(lines, prefix+wrapped[0])
			for _, continuation := range wrapped[1:] {
				lines = append(lines, "  "+continuation)
			}
		}
		if section.failed && section.loaded {
			lines = append(lines, "  (refresh failed)")
		}
	}
	s.viewport.SetWidth(width)
	s.viewport.SetHeight(max(1, s.Height-settingsInventoryVerticalInset))
	s.viewport.SetContent(strings.Join(lines, "\n"))
}

func (s *SettingsView) startEdit() {
	s.draftID++
	s.readBlocked = false
	s.ideEdited, s.terminalEdited, s.personasEdited, s.mcpsEdited = false, false, false, false
	s.saveBlocked = false
	s.mode = SettingsModeEdit
	s.focus = settingsFocusIDECommand
	s.input.SetValue(s.settings.IDECommand)
	s.terminalInput.SetValue(s.settings.TerminalCommand)
	s.syncFocus()
}

func (s *SettingsView) syncFocus() {
	if s.focus == settingsFocusIDECommand {
		s.input.Focus()
		s.terminalInput.Blur()
		return
	}
	if s.focus == settingsFocusTerminalCommand {
		s.input.Blur()
		s.terminalInput.Focus()
		return
	}
	s.input.Blur()
	s.terminalInput.Blur()
}

func (s *SettingsView) View() string {
	var content string
	if s.mode == SettingsModeEdit {
		content = s.renderEdit()
	} else {
		content = s.renderDisplay()
	}
	if s.saving {
		return content + "\nSaving settings…"
	}
	if s.readBlocked {
		return content + "\nLoading settings…"
	}
	if s.saveBlocked {
		return content + "\nA settings save is still in progress"
	}
	return content
}

func (s *SettingsView) renderDisplay() string {
	title := styles.TitleStyle.Padding(0, 1).Render("Settings")
	width := max(1, s.Width-settingsInventoryHorizontalInset)
	command := func(label, value string) string {
		if value == "" {
			value = "(not configured)"
		}
		return label + components.TruncateHead(components.DisplayText(value), max(0, width-lipgloss.Width(label)))
	}
	values := []string{
		command("IDE Command: ", s.settings.IDECommand),
		command("Terminal Command: ", s.settings.TerminalCommand),
		fmt.Sprintf("Show Personas In Card Editor: %s", enabledLabel(s.settings.ShowPersonasInCardEditor)),
		fmt.Sprintf("Show MCPs In Card Editor: %s", enabledLabel(s.settings.ShowMCPsInCardEditor)),
	}
	s.updateInventory()
	box := lipgloss.NewStyle().
		Border(lipgloss.RoundedBorder()).
		BorderForeground(styles.Gray).
		Padding(0, 1).
		Width(max(1, s.Width-settingsFrameWidthInset)).
		Render(strings.Join(values, "\n") + "\n\n" + s.viewport.View())
	footer := lipgloss.NewStyle().Foreground(styles.Gray).Render("e=edit • ↑/↓/PgUp/PgDn=scroll • Esc=go back")
	return lipgloss.JoinVertical(lipgloss.Left, title, box, footer)
}

func (s *SettingsView) renderEdit() string {
	title := styles.TitleStyle.Padding(0, 1).Render("Edit Settings")
	explanationWidth := max(settingsExplanationWide, s.input.Width())

	explanation := lipgloss.NewStyle().
		Foreground(styles.SecondaryColor).
		Width(explanationWidth).
		Render("Configure launch commands and optional card editor sections. Use $PATH as the session workspace path.")

	inputBox := lipgloss.NewStyle().
		Border(lipgloss.RoundedBorder()).
		BorderForeground(s.focusBorderColor(settingsFocusIDECommand)).
		Padding(0, settingsBoxPadding).
		Render(s.input.View())
	terminalBox := lipgloss.NewStyle().
		Border(lipgloss.RoundedBorder()).
		BorderForeground(s.focusBorderColor(settingsFocusTerminalCommand)).
		Padding(0, settingsBoxPadding).
		Render(s.terminalInput.View())

	personasLine := s.renderToggleLine(settingsFocusPersonas, "Show Personas In Card Editor", s.settings.ShowPersonasInCardEditor)
	mcpsLine := s.renderToggleLine(settingsFocusMCPs, "Show MCPs In Card Editor", s.settings.ShowMCPsInCardEditor)
	puppetSourcesLine := s.renderActionLine(settingsFocusPuppetSources, "Manage Puppet Sources")
	workspaceSourcesLine := s.renderActionLine(settingsFocusWorkspaceSources, "Manage Workspace Sources")
	skillSourcesLine := s.renderActionLine(settingsFocusSkillSources, "Manage Skill Sources")
	personaSourcesLine := s.renderActionLine(settingsFocusPersonaSources, "Manage Persona Sources")
	mcpServersLine := s.renderActionLine(settingsFocusMCPServers, "Manage MCP Servers")

	footer := lipgloss.NewStyle().
		Foreground(styles.Gray).
		Render("Tab=next Shift+Tab=prev Space=toggle Enter=select Esc=cancel")

	lines := []string{title, explanation, lipgloss.NewStyle().Bold(true).Render("IDE Command"), inputBox,
		lipgloss.NewStyle().Bold(true).Render("Terminal Command (opens a separate window)"), terminalBox,
		personasLine, mcpsLine, puppetSourcesLine, workspaceSourcesLine, skillSourcesLine, personaSourcesLine, mcpServersLine, footer}
	compact := lipgloss.JoinVertical(lipgloss.Left, lines...)
	// Reserve a row for pending feedback even before it appears.
	if lipgloss.Height(compact)+5 > s.Height {
		return compact
	}
	return lipgloss.JoinVertical(
		lipgloss.Left,
		title,
		"",
		explanation,
		"",
		lines[2],
		inputBox,
		lines[4],
		terminalBox,
		personasLine,
		mcpsLine,
		"",
		puppetSourcesLine,
		workspaceSourcesLine,
		skillSourcesLine,
		personaSourcesLine,
		mcpServersLine,
		"",
		footer,
	)
}

func (s *SettingsView) renderToggleLine(index int, label string, enabled bool) string {
	prefix := "  "
	style := lipgloss.NewStyle()
	if s.focus == index {
		prefix = "> "
		style = style.Foreground(styles.HighlightColor).Bold(true)
	}
	return style.Render(fmt.Sprintf("%s[%s] %s", prefix, enabledLabel(enabled), label))
}

func (s *SettingsView) renderActionLine(index int, label string) string {
	prefix := "  "
	style := lipgloss.NewStyle()
	if s.focus == index {
		prefix = "> "
		style = style.Foreground(styles.HighlightColor).Bold(true)
	}
	return style.Render(fmt.Sprintf("%s→ %s", prefix, label))
}

func (s *SettingsView) focusBorderColor(index int) color.Color {
	if s.focus == index {
		return focusedBorderColor
	}
	return styles.Gray
}

func enabledLabel(enabled bool) string {
	if enabled {
		return "on"
	}
	return "off"
}

func (s *SettingsView) SetSize(width, height int) {
	s.Base.SetSize(width, height)
	boxWidth := min(width*settingsWidthNumerator/settingsWidthDenominator, settingsMaxBoxWidth)
	inputWidth := max(1, boxWidth-2*settingsBoxPadding-settingsBorderColumns)
	s.input.SetWidth(inputWidth)
	s.terminalInput.SetWidth(inputWidth)
	s.updateInventory()
}
