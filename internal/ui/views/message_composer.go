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
	editor.SetHeight(4)
	m := &MessageComposer{draft: draft, editor: editor, submit: submit, cancel: cancel}
	for i := range m.values {
		m.values[i] = textinput.New()
		m.values[i].SetWidth(18)
	}
	m.values[0].Placeholder = "minutes"
	m.values[1].Placeholder = "minutes"
	m.values[2].Placeholder = "HH:MM:SS"
	return m
}
func (m *MessageComposer) Init() tea.Cmd { return nil }
func (m *MessageComposer) SetSize(width, height int) {
	m.Base.SetSize(width, height)
	m.editor.SetWidth(max(1, width-8))
	m.editor.SetHeight(max(2, min(5, height-12)))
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
	if v == 5 && m.selected > 0 {
		m.values[m.selected-1].Focus()
	}
}
func (m *MessageComposer) moveFocus(back bool) {
	maxFocus := 6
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
	if m.selected == 0 && f == 5 {
		f = 6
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
	if key, ok := msg.(tea.KeyPressMsg); ok {
		if key.String() == "ctrl+enter" {
			return m, m.confirm()
		}
		switch key.Code {
		case tea.KeyEsc:
			return m, m.cancel()
		case tea.KeyTab:
			m.moveFocus(key.Mod.Contains(tea.ModShift))
			return m, nil
		case tea.KeyEnter:
			if m.focus >= 1 && m.focus <= 4 {
				m.selected = m.focus - 1
				return m, nil
			}
			if m.focus == 6 {
				return m, m.confirm()
			}
		case tea.KeySpace:
			if m.focus >= 1 && m.focus <= 4 {
				m.selected = m.focus - 1
				return m, nil
			}
		}
	}
	var cmd tea.Cmd
	if m.focus == 0 {
		m.editor, cmd = m.editor.Update(msg)
	} else if m.focus == 5 && m.selected > 0 {
		m.values[m.selected-1], cmd = m.values[m.selected-1].Update(msg)
	}
	return m, cmd
}
func (m *MessageComposer) View() string {
	var b strings.Builder
	fmt.Fprintf(&b, "Message to %s\n\n", components.TruncateHead(components.DisplayText(m.draft.Name), max(1, m.Width-12)))
	if m.result != "" {
		fmt.Fprintf(&b, "%s\n\n%s\nEnter/Esc=return", components.TruncateHead(components.DisplayText(m.draft.Text), m.Width), components.DisplayText(m.result))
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
			fmt.Fprintf(&b, "   %s %s", marker(5), m.values[i-1].View())
		}
		b.WriteByte('\n')
	}
	fmt.Fprintf(&b, "%s [Submit]\n", marker(6))
	if m.pending {
		b.WriteString("Scheduling...\n")
	} else if m.err != nil {
		fmt.Fprintf(&b, "%s\n", components.DisplayText(m.err.Error()))
	}
	b.WriteString("Tab/Shift+Tab=focus  Space/Enter=select  Ctrl+Enter=send  Esc=cancel")
	return components.ClampToSize(b.String(), m.Width, m.Height)
}
