package views_test

import (
	"errors"
	"os"
	"path/filepath"
	"reflect"
	"strings"

	"testing"

	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/api"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

func TestCardEditorSkillLabelsAndSelections(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	skills := []contracts.SkillOption{
		{ID: "a", Name: "format", SourceRoot: "/one/shared"},
		{ID: "b", Name: "format", SourceRoot: "/two/shared"},
		{ID: "c", Name: "format", Builtin: true},
		{ID: "d", Name: "format"},
		{ID: "e", Name: "format"},
		{ID: "f", Name: "unique", SourceRoot: "/other"},
	}
	choices := contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Value: skills}}
	e.SetChoices(choices)
	want := []string{
		"format (/one/shared)",
		"format (/two/shared)",
		"format (built-in)",
		"format (unknown source) (d)",
		"format (unknown source) (e)",
		"unique",
	}
	for i, item := range e.SkillList().Items() {
		if item.GetLabel() != want[i] || item.GetID() != skills[i].ID {
			t.Fatalf("item %d: %s %s", i, item.GetID(), item.GetLabel())
		}
	}
	e.SkillList().Toggle("a")
	e.SkillList().Toggle("b")
	e.SkillList().SetSearchQuery("/two/shared")
	if items := e.SkillList().FilteredItems(); len(items) != 1 || items[0].GetID() != "b" {
		t.Fatalf("search: %v", items)
	}
	e.SkillList().SetSearchQuery("")
	e.SkillList().SetSelectedOnly(true)
	if items := e.SkillList().FilteredItems(); len(items) != 2 || items[0].GetLabel() != want[0] {
		t.Fatalf("selected: %v", items)
	}
	e.SetChoices(
		contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Err: errors.New("failed")}},
	)
	if e.SkillList().Items()[0].GetLabel() != want[0] {
		t.Fatal("failed refresh changed label")
	}
	choices.Skills.Value = skills[:1]
	e.SetChoices(choices)
	if e.SkillList().Items()[0].GetLabel() != "format" {
		t.Fatal("suffix retained after refresh")
	}
	if got := e.Draft().Values.SkillIDs; !reflect.DeepEqual(got, []string{"a", "b"}) {
		t.Fatalf("selections: %v", got)
	}
}

func TestSkillLabelsRemainDistinctWhenRendered(t *testing.T) {
	for _, roots := range [][]string{{"/repo/team-skills", "/repo/local-skills"}, {"/" + strings.Repeat("same/", 20) + "one/shared", "/" + strings.Repeat("same/", 20) + "two/shared"}} {
		e := views.NewCardEditor(views.CardEditorCallbacks{})
		e.SetSize(80, 24)
		name := strings.Repeat("format-", 12) + "check"
		e.SetChoices(
			contracts.CardEditorChoices{
				Skills: contracts.ReadResult[[]contracts.SkillOption]{
					Attempted: true,
					Value: []contracts.SkillOption{
						{ID: "a", Name: name, SourceRoot: roots[0]},
						{ID: "b", Name: name, SourceRoot: roots[1]},
					},
				},
			},
		)
		list := e.SkillList()
		list.SetFocused(true)
		var rows []string
		for n := range 2 {
			list.SetCursor(n)
			for line := range strings.SplitSeq(ansi.Strip(list.View()), "\n") {
				if strings.HasPrefix(line, "> [ ] ") {
					rows = append(rows, line)
					if ansi.StringWidth(line) > 80 {
						t.Fatalf("wide row: %q", line)
					}
					break
				}
			}
		}
		if len(rows) != 2 || rows[0] == rows[1] {
			t.Fatalf("indistinguishable rows: %q", rows)
		}
	}
}

func TestDecoratedMCPCLIAutoSelection(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSettings(models.EditorSettings{ShowMCPs: true})
	e.SetChoices(
		contracts.CardEditorChoices{
			Skills: contracts.ReadResult[[]contracts.SkillOption]{
				Attempted: true,
				Value: []contracts.SkillOption{
					{ID: "builtin", Name: "mcp-cli", Builtin: true},
					{ID: "other", Name: "mcp-cli", SourceRoot: "/other"},
				},
			},
			MCPs: contracts.ReadResult[[]contracts.EditorOption]{
				Attempted: true,
				Value:     []contracts.EditorOption{{ID: "server", Name: "server"}},
			},
		},
	)
	if e.SkillList().Items()[0].GetLabel() != "mcp-cli (built-in)" {
		t.Fatal("expected decorated skill")
	}
	for e.FocusIndex() != views.FocusMCPs {
		e.CycleFocus(1)
	}
	e.Update(tea.KeyPressMsg{Code: tea.KeySpace, Text: " "})
	if !e.SkillList().IsSelected("builtin") {
		t.Fatal("canonical mcp-cli was not selected")
	}
}

func TestSkillLabelsDistinguishSanitizedSources(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 24)
	e.SetChoices(
		contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Value: []contracts.SkillOption{
			{ID: "first", Name: "format", SourceRoot: "/repo/team tools"},
			{ID: "second", Name: "format", SourceRoot: "/repo/team\ttools"},
		}}},
	)
	list := e.SkillList()
	list.SetFocused(true)
	var rows []string
	for n := range 2 {
		list.SetCursor(n)
		for line := range strings.SplitSeq(ansi.Strip(list.View()), "\n") {
			if strings.HasPrefix(line, "> [ ] ") {
				rows = append(rows, line)
				break
			}
		}
	}
	if len(rows) != 2 || rows[0] == rows[1] || !strings.Contains(rows[0], "[") || !strings.Contains(rows[1], "[") {
		t.Fatalf("rows: %q", rows)
	}
	list.SetSearchQuery("team\ttools")
	if items := list.FilteredItems(); len(items) != 1 || items[0].GetID() != "second" {
		t.Fatalf("raw source search: %v", items)
	}
}

func TestSkillLabelsShowDistinguishingPathSegments(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 24)
	prefix := "/" + strings.Repeat("long-common-prefix/", 10)
	name := strings.Repeat("format-", 12) + "check"
	e.SetChoices(
		contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Value: []contracts.SkillOption{
			{ID: "a", Name: name, SourceRoot: prefix + "frontend/skills"},
			{ID: "b", Name: name, SourceRoot: prefix + "backend/skills"},
		}}},
	)
	list := e.SkillList()
	list.SetFocused(true)
	for n, want := range []string{"frontend/skills", "backend/skills"} {
		list.SetCursor(n)
		found := false
		for row := range strings.SplitSeq(ansi.Strip(list.View()), "\n") {
			if strings.HasPrefix(row, "> [ ] ") {
				found = strings.Contains(row, want) && ansi.StringWidth(row) <= 80
				if !found {
					t.Fatalf("row missing %q: %q", want, row)
				}
				break
			}
		}
		if !found {
			t.Fatalf("missing selected row %d", n)
		}
	}
	list.SetSearchQuery(prefix + "frontend")
	if items := list.FilteredItems(); len(items) != 1 || items[0].GetID() != "a" {
		t.Fatalf("full path search: %v", items)
	}
}

func TestSkillLabelsDistinguishLiteralFromDecorated(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 24)
	e.SetChoices(
		contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Value: []contracts.SkillOption{
			{ID: "a", Name: "format", SourceRoot: "/repo/team-skills"},
			{ID: "b", Name: "format", SourceRoot: "/repo/local-skills"},
			{ID: "c", Name: "format (team-skills)", SourceRoot: "/repo/team-skills"},
		}}},
	)
	list := e.SkillList()
	list.SetFocused(true)
	rows := make(map[string]bool)
	for n := range 3 {
		list.SetCursor(n)
		for row := range strings.SplitSeq(ansi.Strip(list.View()), "\n") {
			if strings.HasPrefix(row, "> [ ] ") {
				if rows[row] {
					t.Fatalf("duplicate row: %q", row)
				}
				rows[row] = true
				break
			}
		}
	}
	if len(rows) != 3 {
		t.Fatalf("missing rows: %v", rows)
	}
	if !strings.Contains(list.Items()[0].GetLabel(), "(a)") || !strings.Contains(list.Items()[2].GetLabel(), "(c)") {
		t.Fatalf("missing IDs: %q, %q", list.Items()[0].GetLabel(), list.Items()[2].GetLabel())
	}
}

func TestDiscoveredSkillsSanitizationCollisionTerminates(t *testing.T) {
	root := t.TempDir()
	names := []string{"format\x1b]first", "format\x1b]second"}
	for _, name := range names {
		if err := os.Mkdir(filepath.Join(root, name), 0o755); err != nil {
			t.Fatal(err)
		}
	}
	e := discoveredSkillEditor(t, []string{root})
	rows := map[string]bool{}
	for _, name := range names {
		id := config.SkillIDFromSource(filepath.Join(root, name))
		row := renderedSkillRow(t, e, id)
		if rows[row] || !strings.Contains(row, "format") || !strings.Contains(row, "[") {
			t.Fatalf("invalid row: %q", row)
		}
		rows[row] = true
	}
}

func TestDiscoveredSkillCollisionKeepsSourceVisible(t *testing.T) {
	root := t.TempDir()
	team := filepath.Join(root, "team-skills")
	local := filepath.Join(root, "local-skills")
	for _, path := range []string{filepath.Join(team, "format"), filepath.Join(team, "format (team-skills)"), filepath.Join(local, "format")} {
		if err := os.MkdirAll(path, 0o755); err != nil {
			t.Fatal(err)
		}
	}
	e := discoveredSkillEditor(t, []string{team, local})
	teamRow := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(team, "format")))
	literalRow := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(team, "format (team-skills)")))
	if !strings.Contains(teamRow, "(team-skills)") || teamRow == literalRow || !strings.Contains(teamRow, "[") {
		t.Fatalf("rows: %q, %q", teamRow, literalRow)
	}
}

func discoveredSkillEditor(t *testing.T, roots []string) *views.CardEditor {
	t.Helper()
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if err = repo.SaveSkillSources(roots); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncSkillsFromSources(); err != nil {
		t.Fatal(err)
	}
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 24)
	choices := api.New(repo, nil).ReadCardEditorChoices()
	if choices.Skills.Err != nil {
		t.Fatal(choices.Skills.Err)
	}
	e.SetChoices(choices)
	return e
}

func renderedSkillRow(t *testing.T, e *views.CardEditor, id string) string {
	t.Helper()
	list := e.SkillList()
	list.SetFocused(true)
	for i, item := range list.Items() {
		if item.GetID() == id {
			list.SetCursor(i)
			for row := range strings.SplitSeq(ansi.Strip(list.View()), "\n") {
				if strings.HasPrefix(row, "> [ ] ") {
					if ansi.StringWidth(row) > 80 {
						t.Fatalf("wide row: %q", row)
					}
					return row
				}
			}
		}
	}
	t.Fatalf("skill row missing: %s", id)
	return ""
}

func TestDiscoveredLongSourceKeepsDistinguishingProject(t *testing.T) {
	root := t.TempDir()
	var roots []string
	for _, project := range []string{"frontend", "backend"} {
		source := filepath.Join(root, project, ".claude", "plugins", "marketplaces", "engineering-tools", "skills")
		if err := os.MkdirAll(filepath.Join(source, "configuration-management"), 0o755); err != nil {
			t.Fatal(err)
		}
		roots = append(roots, source)
	}
	e := discoveredSkillEditor(t, roots)
	for i, project := range []string{"frontend", "backend"} {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(roots[i], "configuration-management")))
		if !strings.Contains(row, project+"/…/") || !strings.Contains(row, "/skills") {
			t.Fatalf("source missing from row: %q", row)
		}
	}
}

func TestDiscoveredMalformedSkillNameKeepsSource(t *testing.T) {
	root := t.TempDir()
	name := "format\x1b]unterminated"
	roots := []string{filepath.Join(root, "team-skills"), filepath.Join(root, "local-skills")}
	for _, source := range roots {
		if err := os.MkdirAll(filepath.Join(source, name), 0o755); err != nil {
			t.Fatal(err)
		}
	}
	e := discoveredSkillEditor(t, roots)
	for _, source := range roots {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(source, name)))
		if !strings.Contains(row, "format ("+filepath.Base(source)+")") {
			t.Fatalf("source missing from row: %q", row)
		}
	}
}

func TestDiscoveredAbbreviatedSourcesRemainDistinct(t *testing.T) {
	root := t.TempDir()
	var roots []string
	for _, project := range []string{"frontend", "backend"} {
		for _, marketplace := range []string{"engineering-tools", "platform-tools"} {
			source := filepath.Join(root, project, ".claude", "plugins", "marketplaces", marketplace, "skills")
			if err := os.MkdirAll(filepath.Join(source, "configuration-management"), 0o755); err != nil {
				t.Fatal(err)
			}
			roots = append(roots, source)
		}
	}
	e := discoveredSkillEditor(t, roots)
	rows := make(map[string]bool)
	for _, source := range roots {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(source, "configuration-management")))
		project := filepath.Base(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(source))))))
		marketplace := filepath.Base(filepath.Dir(source))
		if rows[row] || !strings.Contains(row, project) || !strings.Contains(row, marketplace) {
			t.Fatalf("ambiguous source %q: %q", source, row)
		}
		rows[row] = true
	}
}

func TestFittedSkillCollisionsRemainDistinctWhileFiltered(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 24)
	name := strings.Repeat("long-name-", 20)
	e.SetChoices(
		contracts.CardEditorChoices{Skills: contracts.ReadResult[[]contracts.SkillOption]{Attempted: true, Value: []contracts.SkillOption{
			{ID: "a", Name: name + "a"}, {ID: "b", Name: name + "b"},
		}}},
	)
	rows := make(map[string]bool)
	for _, id := range []string{"a", "b"} {
		row := renderedSkillRow(t, e, id)
		if rows[row] {
			t.Fatalf("duplicate fitted row: %q", row)
		}
		rows[row] = true
	}
	e.SkillList().Select("a")
	e.SkillList().SetSelectedOnly(true)
	list := e.SkillList()
	list.SetCursor(0)
	filtered := ansi.Strip(list.View())
	found := false
	for row := range rows {
		if strings.Contains(filtered, strings.Replace(row, "[ ]", "[x]", 1)) {
			found = true
		}
	}
	if !found {
		t.Fatalf("filter changed fitted label: %q", filtered)
	}
}

func TestDiscoveredDeepSourcesKeepDistinguishingComponents(t *testing.T) {
	root := t.TempDir()
	var roots []string
	for _, project := range []string{"frontend", "backend"} {
		for _, marketplace := range []string{"engineering-tools", "platform-tools"} {
			source := filepath.Join(root, project, ".claude", "plugins", "marketplaces", marketplace, "curated", "current", "skills")
			if err := os.MkdirAll(filepath.Join(source, "configuration-management"), 0o755); err != nil {
				t.Fatal(err)
			}
			roots = append(roots, source)
		}
	}
	e := discoveredSkillEditor(t, roots)
	rows := make(map[string]bool)
	for _, source := range roots {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(source, "configuration-management")))
		project := filepath.Base(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(filepath.Dir(source))))))))
		marketplace := filepath.Base(filepath.Dir(filepath.Dir(filepath.Dir(source))))
		if rows[row] || !strings.Contains(row, project) || !strings.Contains(row, marketplace) || !strings.Contains(row, "skills") {
			t.Fatalf("ambiguous source %q: %q", source, row)
		}
		rows[row] = true
	}
}

func TestDiscoveredSourceAbbreviationIgnoresDistinctBasename(t *testing.T) {
	root := t.TempDir()
	roots := []string{
		filepath.Join(root, "frontend", ".claude", "plugins", "marketplaces", "engineering-tools", "skills"),
		filepath.Join(root, "backend", ".claude", "plugins", "marketplaces", "engineering-tools", "skills"),
		filepath.Join(root, "team-skills"),
	}
	for _, source := range roots {
		if err := os.MkdirAll(filepath.Join(source, "configuration-management"), 0o755); err != nil {
			t.Fatal(err)
		}
	}
	e := discoveredSkillEditor(t, roots)
	rows := map[string]bool{}
	for i, want := range []string{"frontend", "backend", "team-skills"} {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(roots[i], "configuration-management")))
		if rows[row] || !strings.Contains(row, want) {
			t.Fatalf("missing distinctive source %q: %q", want, row)
		}
		rows[row] = true
	}
}

func TestDiscoveredLongSourceBasenamesStayVisible(t *testing.T) {
	root := t.TempDir()
	roots := []string{
		filepath.Join(root, "mobile-customer-platform-production-automation-skills"),
		filepath.Join(root, "server-customer-platform-production-automation-skills"),
	}
	const name = "validate-generated-configuration"
	for _, source := range roots {
		if err := os.MkdirAll(filepath.Join(source, name), 0o755); err != nil {
			t.Fatal(err)
		}
	}
	e := discoveredSkillEditor(t, roots)
	for _, source := range roots {
		row := renderedSkillRow(t, e, config.SkillIDFromSource(filepath.Join(source, name)))
		if !strings.Contains(row, "("+filepath.Base(source)+")") || !strings.Contains(row, "validate") {
			t.Fatalf("source or name missing: %q", row)
		}
	}
}
