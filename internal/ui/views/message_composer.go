package views

import (
	"fmt"
	"strings"

	"charm.land/bubbles/v2/textarea"
	"charm.land/bubbles/v2/textinput"
	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/components"
)

const (
	composerInitialHeight     = 4
	composerValueWidth        = 18
	composerHorizontalPadding = 8
	composerMinHeight         = 2
	composerMaxHeight         = 5
	composerVerticalPadding   = 12
	composerValueFocus        = 5
	composerSubmitFocus       = 6
	composerTitlePadding      = 12
)

// MessageDraft is the captured destination and editable composer state.
type MessageDraft struct{ DashboardID, SessionID, ActivationID, Name, Text, Mode, Value string }
type MessageComposer struct {
	component.Base

	draft           MessageDraft
	editor          textarea.Model
	values          [3]textinput.Model
	focus, selected int
	pending         bool
	err             error
	result          string
	submit          func(MessageDraft) tea.Cmd
	cancel          func() tea.Cmd
}

func NewMessageComposer(draft MessageDraft, submit func(MessageDraft) tea.Cmd, cancel func() tea.Cmd) *MessageComposer {
	editor := textarea.New()
	editor.Placeholder = "Message to the agent"
	editor.Focus()
	editor.SetHeight(composerInitialHeight)
	m := &MessageComposer{draft: draft, editor: editor, submit: submit, cancel: cancel}
	for i := range m.values {
		m.values[i] = textinput.New()
		m.values[i].SetWidth(composerValueWidth)
	}
	m.values[0].Placeholder = "minutes"
	m.values[1].Placeholder = "minutes"
	m.values[2].Placeholder = "HH:MM:SS"
	return m
}
func (m *MessageComposer) Init() tea.Cmd { return nil }
func (m *MessageComposer) SetSize(width, height int) {
	m.Base.SetSize(width, height)
	m.editor.SetWidth(max(1, width-composerHorizontalPadding))
	m.editor.SetHeight(max(composerMinHeight, min(composerMaxHeight, height-composerVerticalPadding)))
}
func (m *MessageComposer) SetResult(result string, err error) {
	m.pending = false
	m.err = err
	m.result = result
}
func (m *MessageComposer) setFocus(v int) {
	m.focus = v
	m.editor.Blur()
	for i := range m.values {
		m.values[i].Blur()
	}
	if v == 0 {
		m.editor.Focus()
	}
	if v == composerValueFocus && m.selected > 0 {
		m.values[m.selected-1].Focus()
	}
}
func (m *MessageComposer) moveFocus(back bool) {
	maxFocus := composerSubmitFocus
	f := m.focus
	if back {
		f--
		if f < 0 {
			f = maxFocus
		}
	} else {
		f++
		if f > maxFocus {
			f = 0
		}
	}
	if m.selected == 0 && f == composerValueFocus {
		f = composerSubmitFocus
		if back {
			f = 4
		}
	}
	m.setFocus(f)
}
func (m *MessageComposer) confirm() tea.Cmd {
	if m.pending || m.result != "" {
		return nil
	}
	modes := []string{"now", "delay", "every", "at"}
	m.draft.Text = m.editor.Value()
	m.draft.Mode = modes[m.selected]
	m.draft.Value = ""
	if m.selected > 0 {
		m.draft.Value = m.values[m.selected-1].Value()
	}
	m.err = nil
	m.pending = true
	return m.submit(m.draft)
}
func (m *MessageComposer) Update(msg tea.Msg) (component.Model, tea.Cmd) {
	if m.pending {
		return m, nil
	}
	if m.result != "" {
		if key, ok := msg.(tea.KeyPressMsg); ok && (key.Code == tea.KeyEsc || key.Code == tea.KeyEnter) {
			return m, m.cancel()
		}
		return m, nil
	}
	if cmd, handled := m.handleKey(msg); handled {
		return m, cmd
	}
	var cmd tea.Cmd
	if m.focus == 0 {
		m.editor, cmd = m.editor.Update(msg)
	} else if m.focus == composerValueFocus && m.selected > 0 {
		m.values[m.selected-1], cmd = m.values[m.selected-1].Update(msg)
	}
	return m, cmd
}
func (m *MessageComposer) handleKey(msg tea.Msg) (tea.Cmd, bool) {
	if key, ok := msg.(tea.KeyPressMsg); ok {
		if key.String() == "ctrl+enter" {
			return m.confirm(), true
		}
		switch key.Code {
		case tea.KeyEsc:
			return m.cancel(), true
		case tea.KeyTab:
			m.moveFocus(key.Mod.Contains(tea.ModShift))
			return nil, true
		case tea.KeyEnter:
			if m.focus >= 1 && m.focus <= 4 {
				m.selected = m.focus - 1
				return nil, true
			}
			if m.focus == composerSubmitFocus {
				return m.confirm(), true
			}
		case tea.KeySpace:
			if m.focus >= 1 && m.focus <= 4 {
				m.selected = m.focus - 1
				return nil, true
			}
		}
	}
	return nil, false
}
func (m *MessageComposer) View() string {
	var b strings.Builder
	fmt.Fprintf(
		&b,
		"Message to %s\n\n",
		components.TruncateHead(components.DisplayText(m.draft.Name), max(1, m.Width-composerTitlePadding)),
	)
	if m.result != "" {
		fmt.Fprintf(
			&b,
			"%s\n\n%s\nEnter/Esc=return",
			components.TruncateHead(components.DisplayText(m.draft.Text), m.Width),
			components.DisplayText(m.result),
		)
		return components.ClampToSize(b.String(), m.Width, m.Height)
	}
	marker := func(f int) string {
		if m.focus == f {
			return ">"
		}
		return " "
	}
	fmt.Fprintf(&b, "%s Message:\n%s\n", marker(0), m.editor.View())
	labels := []string{"Now", "In x min", "Every x min", "At x:y:z"}
	for i, label := range labels {
		selected := " "
		if m.selected == i {
			selected = "x"
		}
		fmt.Fprintf(&b, "%s (%s) %s", marker(i+1), selected, label)
		if m.selected == i && i > 0 {
			fmt.Fprintf(&b, "   %s %s", marker(composerValueFocus), m.values[i-1].View())
		}
		b.WriteByte('\n')
	}
	fmt.Fprintf(&b, "%s [Submit]\n", marker(composerSubmitFocus))
	if m.pending {
		b.WriteString("Scheduling...\n")
	} else if m.err != nil {
		fmt.Fprintf(&b, "%s\n", components.DisplayText(m.err.Error()))
	}
	b.WriteString("Tab/Shift+Tab=focus  Space/Enter=select  Ctrl+Enter=send  Esc=cancel")
	return components.ClampToSize(b.String(), m.Width, m.Height)
}
