package views_test

import (
	"errors"
	"fmt"
	"strings"
	"testing"

	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

func TestSettingsInventoryRetentionAndScrolling(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSize(80, 21)
	source := func(rows ...contracts.SourceRow) contracts.ReadResult[[]contracts.SourceRow] {
		return contracts.ReadResult[[]contracts.SourceRow]{Attempted: true, Value: rows}
	}
	m := messages.SettingsInventoryMsg{
		Puppets:    source(contracts.SourceRow{Path: "original"}),
		Workspaces: source(contracts.SourceRow{Path: "workspace", IsRoot: true}),
		Skills:     source(),
		Personas:   source(),
		MCPs:       contracts.ReadResult[[]contracts.MCPRow]{Attempted: true, Value: []contracts.MCPRow{{Name: "builtin", Builtin: true}}},
	}
	v.ApplyInventory(m)
	output := v.View()
	for _, want := range []string{"original", "workspace (root)", "(none)", "builtin (built-in)"} {
		if !strings.Contains(output, want) {
			t.Errorf("missing %q", want)
		}
	}
	m.Puppets.Err = errors.New("failure")
	m.Workspaces = source(contracts.SourceRow{Path: "changed"})
	v.ApplyInventory(m)
	output = v.View()
	for _, want := range []string{"original", "refresh failed", "changed"} {
		if !strings.Contains(output, want) {
			t.Errorf("missing %q after failure", want)
		}
	}
	m.Puppets = source()
	m.Workspaces = source()
	for i := range 30 {
		m.Personas.Value = append(m.Personas.Value, contracts.SourceRow{Path: fmt.Sprintf("entry-%02d", i)})
	}
	v.ApplyInventory(m)
	for range 8 {
		v.Update(tea.KeyPressMsg{Code: tea.KeyPgDown})
	}
	output = v.View()
	if !strings.Contains(output, "entry-29") || !strings.Contains(output, "Esc=go back") {
		t.Fatal("scroll did not reach end with help visible")
	}
}

func TestSettingsInventoryWrapsLongEntries(t *testing.T) {
	v := views.NewSettingsView(views.SettingsCallbacks{})
	v.SetSize(80, 21)
	prefix := strings.Repeat("界", 70)
	m := messages.SettingsInventoryMsg{
		Skills: contracts.ReadResult[[]contracts.SourceRow]{
			Attempted: true,
			Value:     []contracts.SourceRow{{Path: prefix + "skill-alpha"}, {Path: prefix + "skill-beta"}},
		},
		MCPs: contracts.ReadResult[[]contracts.MCPRow]{
			Attempted: true,
			Value:     []contracts.MCPRow{{Name: strings.Repeat("server-", 20) + "mcp-end"}},
		},
	}
	v.ApplyInventory(m)
	seen := map[string]bool{}
	for range 40 {
		output := v.View()
		for _, name := range []string{"alpha", "beta", "end"} {
			seen[name] = seen[name] || strings.Contains(output, name)
		}
		for line := range strings.SplitSeq(output, "\n") {
			if lipgloss.Width(line) > 80 {
				t.Fatalf("line exceeds width: %q", line)
			}
		}
		v.Update(tea.KeyPressMsg{Code: tea.KeyDown})
	}
	for name, found := range seen {
		if !found {
			t.Errorf("%s is not reachable", name)
		}
	}
}
