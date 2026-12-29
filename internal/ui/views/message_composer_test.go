//nolint:testpackage // Checks private focus and editor state during keyboard interaction.
package views

import (
	"errors"
	"strings"
	"testing"

	tea "charm.land/bubbletea/v2"
	"github.com/charmbracelet/x/ansi"
)

func TestMessageComposerFocusSubmitAndFit(t *testing.T) {
	var captured MessageDraft
	composer := NewMessageComposer(
		MessageDraft{Name: strings.Repeat("界", 100)},
		func(d MessageDraft) tea.Cmd { captured = d; return nil },
		func() tea.Cmd { return nil },
	)
	composer.SetSize(80, 22)
	composer.editor.SetValue("hello")
	key := func(k tea.KeyPressMsg) { composer.Update(k) }
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	key(tea.KeyPressMsg{Code: tea.KeyEnter})
	if composer.selected != 1 {
		t.Fatal("delay option was not selected")
	}
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	if composer.focus != 5 {
		t.Fatalf("focus=%d, want input", composer.focus)
	}
	composer.values[0].SetValue("5")
	key(tea.KeyPressMsg{Code: tea.KeyTab})
	key(tea.KeyPressMsg{Code: tea.KeyEnter})
	if captured.Text != "hello" || captured.Mode != "delay" || captured.Value != "5" {
		t.Fatalf("draft=%#v", captured)
	}
	for line := range strings.SplitSeq(composer.View(), "\n") {
		if ansi.StringWidth(line) > 80 {
			t.Fatalf("line exceeds width: %q", line)
		}
	}
	if len(strings.Split(composer.View(), "\n")) > 22 {
		t.Fatal("composer exceeds height")
	}
	composer.SetResult("", nil)
	key(tea.KeyPressMsg{Code: tea.KeyEnter})
}

func TestMessageComposerSuccessIsReadOnly(t *testing.T) {
	var submissions int
	composer := NewMessageComposer(
		MessageDraft{Name: "target"},
		func(MessageDraft) tea.Cmd { submissions++; return nil },
		func() tea.Cmd { return nil },
	)
	composer.SetSize(80, 22)
	composer.editor.SetValue("original")
	composer.confirm()
	composer.SetResult("Message queued; Esc returns to dashboard", nil)
	composer.Update(tea.PasteMsg{Content: " edited"})
	composer.Update(tea.KeyPressMsg{Text: "x"})
	composer.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	if got := composer.editor.Value(); got != "original" {
		t.Fatalf("success view changed to %q", got)
	}
	if submissions != 1 || !strings.Contains(composer.View(), "Enter/Esc=return") {
		t.Fatalf("success view: %q, submissions=%d", composer.View(), submissions)
	}
}

func TestMessageComposerPendingFreezesPasteUntilFailure(t *testing.T) {
	var captured MessageDraft
	composer := NewMessageComposer(
		MessageDraft{Name: "target"},
		func(d MessageDraft) tea.Cmd { captured = d; return nil },
		func() tea.Cmd { return nil },
	)
	composer.SetSize(80, 22)
	composer.editor.SetValue("original")
	composer.confirm()
	composer.Update(tea.PasteMsg{Content: " extra"})
	if got := composer.editor.Value(); got != "original" || captured.Text != "original" {
		t.Fatalf("pending draft=%q submitted=%q", got, captured.Text)
	}
	composer.SetResult("", errors.New("admission failed"))
	composer.Update(tea.PasteMsg{Content: " extra"})
	if got := composer.editor.Value(); !strings.Contains(got, " extra") {
		t.Fatalf("draft not editable after failure: %q", got)
	}
}
