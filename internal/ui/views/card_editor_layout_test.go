package views_test

import (
	"fmt"
	"slices"
	"strconv"
	"strings"
	"testing"
	"unicode/utf8"

	tea "charm.land/bubbletea/v2"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/uitest"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

// The card editor stays within its assigned width and height. Hidden capability
// sections occupy no rows, the help line stays last, and tall forms scroll to
// keep the focused field visible.

const moreAbove, moreBelow = "↑ more", "↓ more"

// cardEditorMinRows is the editor height on the smallest supported terminal.
const cardEditorMinRows = views.MinTerminalHeight

type layoutItem struct{ label, desc string }

func (i layoutItem) GetID() string          { return i.label }
func (i layoutItem) GetLabel() string       { return i.label }
func (i layoutItem) GetDescription() string { return i.desc }

// layoutItems builds n capability items. Labels are clipped to maxLabel columns
// here; pass a large maxLabel to see the list clip them itself.
func layoutItems(n, maxLabel int) []components.CapabilityItem {
	names := uitest.AdversarialNames
	items := make([]components.CapabilityItem, n)
	for i := range items {
		items[i] = layoutItem{
			label: fmt.Sprintf("%d-%s", i, ansi.Truncate(names[i%len(names)], maxLabel, "")),
			desc:  strings.Repeat("desc ", 30),
		}
	}
	return items
}

const sweepLabelWidth = 30

func newLayoutEditor(personas, mcps bool, items int, long bool) *views.CardEditor {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	settings := config.DefaultAppSettings()
	settings.ShowPersonasInCardEditor = personas
	settings.ShowMCPsInCardEditor = mcps
	setEditorSettings(e, settings)
	e.SkillList().SetItems(layoutItems(items, sweepLabelWidth))
	e.PersonaList().SetItems(layoutItems(items, sweepLabelWidth))
	e.MCPList().SetItems(layoutItems(items, sweepLabelWidth))
	card := config.IDCard{ID: "c1", Name: "Master mind", Driver: "claude", Model: "opus", Puppet: "cat"}
	if long {
		card = config.IDCard{
			ID:           "c1",
			Name:         strings.Repeat("n", 200),
			Driver:       "漢字のドライバー" + strings.Repeat("d", 100),
			Model:        "🚀" + strings.Repeat("m", 300),
			Puppet:       "cat",
			FaceStyle:    strings.Repeat("f", 100),
			AgentsMD:     "first line of content\nsecond line",
			AgentsMDPath: "/a/very/long/path/to/an/AGENTS.md/file/that/does/not/fit/in/the/summary",
		}
	}
	loadEditor(e, card)
	return e
}

type cardEditorCase struct {
	personas, mcps, long bool
	items, w, h, focus   int
}

func (c cardEditorCase) label() string {
	return fmt.Sprintf("personas=%v mcps=%v items=%d long=%v %dx%d focus=%d",
		c.personas, c.mcps, c.items, c.long, c.w, c.h, c.focus)
}

// cardEditorCases is the sweep: every combination of the optional sections,
// content and size, with every focus target in turn (the focused row renders
// differently) at one size and focus 0 at the others.
func cardEditorCases() []cardEditorCase {
	var cases []cardEditorCase
	for _, sections := range [][2]bool{{false, false}, {false, true}, {true, false}, {true, true}} {
		personas, mcps := sections[0], sections[1]
		minH := cardEditorMinRows
		for _, content := range []struct {
			items int
			long  bool
		}{{0, false}, {0, true}, {40, false}, {40, true}} {
			for _, size := range [][2]int{{80, minH}, {80, minH + 1}, {80, 60}, {81, minH}, {160, minH}, {160, 60}} {
				foci := 1
				if size == [2]int{80, minH + 1} {
					foci = views.FocusCount
				}
				for focus := range foci {
					cases = append(cases, cardEditorCase{personas, mcps, content.long, content.items, size[0], size[1], focus})
				}
			}
		}
	}
	return cases
}

func TestCardEditorLayoutSweep(t *testing.T) {
	for _, c := range cardEditorCases() {
		e := newLayoutEditor(c.personas, c.mcps, c.items, c.long)
		e.SetSize(c.w, c.h)
		for i := 0; e.FocusIndex() != c.focus && i < views.FocusCount*2; i++ {
			e.CycleFocus(1)
		}
		if e.FocusIndex() != c.focus {
			continue // hidden section: Tab cannot land there
		}
		assertCardEditorShape(t, e, c.personas, c.mcps, c.w, c.h, c.label())
	}
}

func assertCardEditorShape(t *testing.T, e *views.CardEditor, personas, mcps bool, w, h int, label string) {
	t.Helper()
	out := e.View()
	uitest.AssertWithin(t, out, w, h, label)
	lines := strings.Split(ansi.Strip(out), "\n")
	if len(lines) != h || !strings.HasPrefix(lines[len(lines)-2], "╰") {
		t.Errorf("%s: frame and legend should fill all %d rows:\n%s", label, h, out)
	}
	if last := lines[len(lines)-1]; !strings.HasPrefix(last, "Enter=save Tab=next Ctrl+R=reload Esc=cancel") {
		t.Errorf("%s: last line is %q, want the help line:\n%s", label, last, ansi.Strip(out))
	}
	if strings.Contains(out, moreAbove) || strings.Contains(out, moreBelow) {
		return // scrolled: which sections are on screen depends on the focus
	}
	for section, want := range map[string]bool{"Skills (": true, "Personas (": personas, "MCPs (": mcps} {
		if got := strings.Contains(strings.Join(lines, "\n"), section); got != want {
			t.Errorf("%s: section %q present=%v, want %v:\n%s", label, section, got, want, ansi.Strip(out))
		}
	}
}

// TestCardEditorFitsSmallTerminal: the editor must fit its box on every
// terminal from the 24-row minimum up. The capability lists are floored at
// minCapListHeight, so on a short terminal the form is taller than its box and
// has to scroll instead of overflowing (it used to be 30 lines in a 20-line
// box at 80x24 with the default settings, help line cut off).
func TestCardEditorFitsSmallTerminal(t *testing.T) {
	for _, personas := range []bool{false, true} {
		for _, mcps := range []bool{false, true} {
			for rows := views.MinTerminalHeight; rows < 40; rows++ {
				e := newLayoutEditor(personas, mcps, 40, false)
				e.SetSize(80, rows-views.CoordinatorRows)
				uitest.AssertWithin(t, e.View(), 80, rows-views.CoordinatorRows,
					fmt.Sprintf("personas=%v mcps=%v rows=%d", personas, mcps, rows))
			}
		}
	}
}

// TestCardEditorAgentsMDSummaryIsValidUTF8: the AGENTS.md row used to trim its
// content and path summaries by byte, so non-ASCII text was cut mid-rune (same
// defect as the session list's working-dir trimming).
func TestCardEditorAgentsMDSummaryIsValidUTF8(t *testing.T) {
	e := newLayoutEditor(false, false, 0, false)
	card := config.IDCard{
		ID:           "c1",
		AgentsMD:     strings.Repeat("漢字のコンテンツ", 5),
		AgentsMDPath: "/ホーム/ユーザー/プロジェクト/とても長い/パス/AGENTS.md",
	}
	loadEditor(e, card)
	e.SetSize(100, 40)
	if out := e.View(); !utf8.ValidString(out) {
		t.Errorf("view is not valid UTF-8:\n%q", out)
	}
}

// TestCardEditorLongLinesAreClipped: the workspace and puppet lines and the
// capability list labels used to be written out unclipped, so a long workspace
// name, a long puppet name or a long skill/MCP name made the line wider than
// the editor (the terminal then wraps it, pushing the help line off the bottom).
func TestCardEditorLongLinesAreClipped(t *testing.T) {
	e := newLayoutEditor(true, true, 0, false)
	e.SkillList().SetItems(layoutItems(5, 500))
	card := config.IDCard{ID: "c1", Name: "n", Puppet: strings.Repeat("p", 200), WorkspaceID: strings.Repeat("w", 200)}
	loadEditor(e, card)
	e.SetSize(80, 50)
	uitest.AssertWithin(t, e.View(), 80, 50, "long lines")
}

func TestFocusedSubWorkspaceClearHintFitsLongSummaries(t *testing.T) {
	for _, width := range []int{views.MinTerminalWidth, 120, 200} {
		e := newLayoutEditor(true, true, 0, false)
		workspaces := []config.Workspace{
			{ID: "main", Name: "Main"},
			{ID: "sub-a", Name: strings.Repeat("Alpha Workspace ", 8)},
			{ID: "sub-b", Name: strings.Repeat("Beta Workspace ", 8)},
		}
		setEditorData(e, editorTestData{Workspaces: workspaces})
		loadEditor(e, config.IDCard{ID: "long-sub-workspaces", WorkspaceID: "main", SubWorkspaceIDs: []string{"sub-a", "sub-b"}})
		e.CycleFocus(views.FocusSubWorkspaces)
		height := views.MinTerminalHeight - views.CoordinatorRows
		e.SetSize(width, height)
		out := e.View()
		uitest.AssertWithin(t, out, width, height, fmt.Sprintf("width=%d", width))
		var field string
		for line := range strings.SplitSeq(ansi.Strip(out), "\n") {
			if strings.Contains(line, "> Sub Workspaces: ") {
				field = line
				break
			}
		}
		if field == "" || !strings.Contains(field, "ctrl+x=clear") {
			t.Fatalf("width %d focused sub workspace field omitted clear hint:\n%s", width, ansi.Strip(out))
		}
		if got := ansi.StringWidth(field); got > width {
			t.Fatalf("width %d focused sub workspace row is %d columns", width, got)
		}
	}
}

// focusMarkerLine returns what the view must show for the focused target: the
// text of the line that marks focus. Text inputs have no "> " marker (the
// cursor is the marker), so their label is checked - it is the line's start,
// and is present only when the line is on screen.
func focusMarkerLine(focus int) []string {
	switch focus {
	case views.FocusName:
		return []string{"Name: "}
	case views.FocusDriver:
		return []string{"Driver: "}
	case views.FocusModel:
		return []string{"Model: "}
	case views.FocusReasoningEffort:
		return []string{"Reasoning effort: "}
	case views.FocusFaceStyle:
		return []string{"Face Style: "}
	case views.FocusUseTmp:
		return []string{"Use Tmp Workspace: "}
	case views.FocusShared:
		return []string{"> Shared: "}
	case views.FocusDashboardControl:
		return []string{"> Dashboard Control: "}
	case views.FocusWorkspace:
		return []string{"> Workspace: "}
	case views.FocusSubWorkspaces:
		return []string{"> Sub Workspaces: "}
	case views.FocusPuppet:
		return []string{"> Puppet: "}
	case views.FocusAgentsMD:
		return []string{"> x [ Content: ", "> x [ Path: ", ">   [ Content: ", ">   [ Path: "}
	case views.FocusSkills, views.FocusPersonas, views.FocusMCPs:
		return []string{"> [", "> (no matching"} // the list's cursor row
	}
	return nil
}

// TestCardEditorFocusedFieldAlwaysVisible: on short terminals the form
// scrolls, and Tab through every target must keep the focused one on screen
// and the view inside its box. Below the 24-row minimum (20 and 16 editor rows)
// is covered too: the editor is still sized then, behind the "too small" screen.
//
// Seen to fail: with scrollOffset frozen at 0 (syncScroll returning early) every
// target below the AGENTS.md block went red at 80x20 and at 80x24.
func TestCardEditorFocusedFieldAlwaysVisible(t *testing.T) {
	for _, sections := range [][2]bool{{false, false}, {false, true}, {true, false}, {true, true}} {
		personas, mcps := sections[0], sections[1]
		for _, rows := range []int{20, views.MinTerminalHeight} {
			for _, items := range []int{0, 40} {
				e := newLayoutEditor(personas, mcps, items, false)
				e.SetSize(80, rows-views.CoordinatorRows)
				visited := 0
				for {
					assertFocusedVisible(t, e, fmt.Sprintf("personas=%v mcps=%v rows=%d items=%d focus=%d",
						personas, mcps, rows, items, e.FocusIndex()), rows-views.CoordinatorRows)
					visited++
					e.CycleFocus(1)
					if e.FocusIndex() == views.FocusName {
						break
					}
				}
				if want := 12 + btoi(personas) + btoi(mcps); visited != want {
					t.Fatalf("visited %d focus targets, want %d", visited, want)
				}
			}
		}
	}
}

func assertFocusedVisible(t *testing.T, e *views.CardEditor, label string, h int) {
	t.Helper()
	out := e.View()
	uitest.AssertWithin(t, out, 80, h, label)
	plain := ansi.Strip(out)
	for _, marker := range focusMarkerLine(e.FocusIndex()) {
		if strings.Contains(plain, marker) {
			return
		}
	}
	t.Errorf("%s: the focused target is not on screen:\n%s", label, plain)
}

// TestCardEditorScrollIndicators: a form cut at an edge says so on that edge
// only, in the row the cut content would have used, and the help line stays last.
func TestCardEditorScrollIndicators(t *testing.T) {
	e := newLayoutEditor(true, true, 40, false)
	e.SetSize(80, cardEditorMinRows)
	top := strings.Split(ansi.Strip(e.View()), "\n")
	if strings.Contains(strings.Join(top, "\n"), moreAbove) || !strings.Contains(top[len(top)-3], moreBelow) {
		t.Errorf("at the top want no %q and %q on the row above the help line:\n%s", moreAbove, moreBelow, strings.Join(top, "\n"))
	}
	for e.FocusIndex() != views.FocusMCPs {
		e.CycleFocus(1)
	}
	bottom := strings.Split(ansi.Strip(e.View()), "\n")
	if !strings.Contains(strings.Join(bottom, "\n"), moreAbove) || strings.Contains(strings.Join(bottom, "\n"), moreBelow) {
		t.Errorf("at the bottom want %q on top and no %q:\n%s", moreAbove, moreBelow, strings.Join(bottom, "\n"))
	}
	if len(bottom) != cardEditorMinRows {
		t.Errorf("scrolled form is %d lines, want exactly %d", len(bottom), cardEditorMinRows)
	}
}

func btoi(b bool) int {
	if b {
		return 1
	}
	return 0
}

// TestCardEditorFitsEveryWidth sweeps each width from the minimum to well past
// it with long and adversarial content: the text inputs sit after a label, so
// their width is derived from the editor's, and a derivation that is off by one
// shows up at some widths only (the way the card's pill row did).
func TestCardEditorFitsEveryWidth(t *testing.T) {
	for w := views.MinTerminalWidth; w <= 200; w++ {
		e := newLayoutEditor(true, true, 40, true)
		e.SkillList().SetItems(layoutItems(5, 500))
		e.SetSize(w, cardEditorMinRows)
		for range views.FocusCount {
			uitest.AssertWithin(t, e.View(), w, cardEditorMinRows, fmt.Sprintf("width=%d focus=%d", w, e.FocusIndex()))
			e.CycleFocus(1)
		}
	}
}

// rowOf returns the first row of the plain view that starts with prefix, or -1.
func rowOf(plain, prefix string) int {
	for i, line := range strings.Split(plain, "\n") {
		if strings.Contains(line, prefix) {
			return i
		}
	}
	return -1
}

func typeInto(e *views.CardEditor, text string) {
	for _, ch := range text {
		e.Update(tea.KeyPressMsg{Code: ch, Text: string(ch)})
	}
}

func pressKey(e *views.CardEditor, code rune, n int) {
	for range n {
		e.Update(tea.KeyPressMsg{Code: code})
	}
}

// TestCardEditorListsKeepTheirPlace: the capability lists are stacked, so a
// list that changes height moves everything below it. On a terminal tall
// enough that the form does not scroll, the rows of every list header and of
// the help line must not change when a list scrolls or is searched.
//
// Seen to fail: scrolling a list into its middle pushed the next header down a
// row (both "..." rows), and a search matching 1 item or none pulled it up.
func TestCardEditorListsKeepTheirPlace(t *testing.T) {
	const terminalRows = 43
	e := newLayoutEditor(true, true, 0, false)
	for _, l := range []struct {
		name string
		list *components.CapabilityList
	}{{"skill", e.SkillList()}, {"persona", e.PersonaList()}, {"mcp", e.MCPList()}} {
		items := make([]components.CapabilityItem, 20)
		for i := range items {
			items[i] = layoutItem{label: fmt.Sprintf("%s-%02d", l.name, i)}
		}
		l.list.SetItems(items)
	}
	e.SetSize(80, terminalRows)

	places := func() [4]int {
		plain := ansi.Strip(e.View())
		if strings.Contains(plain, moreAbove) || strings.Contains(plain, moreBelow) {
			t.Fatalf("the form scrolls at %d rows; pick a taller terminal:\n%s", terminalRows, plain)
		}
		return [4]int{rowOf(plain, "Skills"), rowOf(plain, "Personas"), rowOf(plain, "MCPs"), rowOf(plain, "Enter=save")}
	}
	base := places()
	for i, row := range base {
		if row < 0 {
			t.Fatalf("element %d is not on screen:\n%s", i, ansi.Strip(e.View()))
		}
	}

	for _, target := range []struct {
		name   string
		prefix string
	}{{"skills", "skill"}, {"personas", "persona"}} {
		focusCapabilityList(e, target.name)
		check := func(state string) {
			t.Helper()
			if got := places(); got != base {
				t.Errorf("%s, %s: rows of [skills personas mcps help] are %v, want %v:\n%s",
					target.name, state, got, base, ansi.Strip(e.View()))
			}
		}
		if target.name == "skills" {
			e.Update(tea.KeyPressMsg{Code: 's', Mod: tea.ModCtrl})
			check("selected only")
			e.Update(tea.KeyPressMsg{Code: 's', Mod: tea.ModCtrl})
		}
		pressKey(e, tea.KeyDown, 10)
		check("cursor in the middle")
		pressKey(e, tea.KeyDown, 10)
		check("cursor at the bottom")
		typeInto(e, target.prefix+"-07")
		check("search matching 1 item")
		pressKey(e, tea.KeyBackspace, len(target.prefix+"-07"))
		typeInto(e, "zzz")
		check("search matching nothing")
		pressKey(e, tea.KeyBackspace, len("zzz"))
		check("search cleared")
	}
}

func focusCapabilityList(e *views.CardEditor, name string) {
	if name == "personas" {
		e.CycleFocus(1)
		return
	}
	for e.FocusIndex() != views.FocusSkills {
		e.CycleFocus(1)
	}
}

func TestCardEditorGrowsCapabilityPanesUpToTwentyItems(t *testing.T) {
	for _, inventory := range []int{0, 19, 20, 21, 22, 40} {
		t.Run(strconv.Itoa(inventory), func(t *testing.T) {
			e := newLayoutEditor(true, true, inventory, false)
			e.SetSize(80, 24)
			short := countCapabilityRows(e.SkillList().View())
			for _, size := range [][2]int{{120, 48}, {160, 60}} {
				e.SetSize(size[0], size[1])
				assertCardEditorShape(t, e, true, true, size[0], size[1], "resized")
				for _, list := range []*components.CapabilityList{e.SkillList(), e.PersonaList(), e.MCPList()} {
					if got := countCapabilityRows(list.View()); got != min(20, inventory) {
						t.Errorf("%v: got %d items for inventory %d", size, got, inventory)
					}
				}
			}
			if inventory > 20 && short != 1 {
				t.Errorf("short terminal shows %d items per pane, want one", short)
			}
		})
	}
}

func countCapabilityRows(view string) int {
	plain := ansi.Strip(view)
	return strings.Count(plain, "[ ] ") + strings.Count(plain, "[x] ")
}

func TestCardEditorAlignsShortAndOverflowingLists(t *testing.T) {
	e := newLayoutEditor(false, true, 0, false)
	skills := []components.CapabilityItem{layoutItem{label: "first-skill"}}
	skills = append(skills, layoutItems(20, sweepLabelWidth)...)
	e.SkillList().SetItems(skills)
	e.MCPList().SetItems([]components.CapabilityItem{layoutItem{label: "only-mcp"}})
	e.SetSize(120, 40)
	view := ansi.Strip(e.View())
	heading := rowOf(view, "Skills (")
	if heading < 0 || rowOf(view, "MCPs (") != heading ||
		rowOf(view, "first-skill") != heading+2 || rowOf(view, "only-mcp") != heading+2 {
		t.Fatalf("expected both first items on the same row below their headings:\n%s", view)
	}
}

func TestCardEditorRemovesGapsBeforeShrinkingCapabilityPanes(t *testing.T) {
	e := newLayoutEditor(false, false, 40, false)
	for _, tc := range []struct {
		height, items                 int
		beforeWorkspace, beforeSkills bool
	}{
		{47, 20, true, true},
		{46, 20, true, true},
		{43, 20, true, false},
		{42, 20, true, false},
		{47, 20, true, true},
	} {
		e.SetSize(80, tc.height)
		plain := ansi.Strip(e.View())
		lines := strings.Split(plain, "\n")
		for _, check := range []struct {
			label string
			gap   bool
		}{{"│ Workspace:", tc.beforeWorkspace}, {"Skills (", tc.beforeSkills}} {
			row := rowOf(plain, check.label)
			if row < 1 {
				t.Fatalf("%d rows: missing %q:\n%s", tc.height, check.label, plain)
			}
			previous := lines[row-1]
			if check.label == "│ Workspace:" {
				previous = strings.Split(previous, "│")[1]
			}
			blank := strings.Trim(strings.TrimSpace(previous), "│ ") == ""
			if blank != check.gap {
				t.Errorf("%d rows: blank before %q = %t, want %t", tc.height, check.label, blank, check.gap)
			}
		}
		if got := countCapabilityRows(e.SkillList().View()); got != tc.items {
			t.Errorf("%d rows: got %d items, want %d", tc.height, got, tc.items)
		}
	}
}

func TestCardEditorFrameAndCapabilityColumns(t *testing.T) {
	for _, tc := range []struct {
		width   int
		sameRow bool
	}{{115, false}, {116, true}, {120, true}} {
		e := newLayoutEditor(true, true, 3, false)
		e.SetSize(tc.width, 40)
		plain := ansi.Strip(e.View())
		if !strings.Contains(plain, "╭") || !strings.Contains(plain, "╰") || !strings.HasPrefix(plain, "Edit ID Card\n") {
			t.Fatalf("width %d: missing frame or external title:\n%s", tc.width, plain)
		}
		skills, personas, mcps := rowOf(plain, "Skills"), rowOf(plain, "Personas"), rowOf(plain, "MCPs")
		if skills < 0 || skills != personas || (skills == mcps) != tc.sameRow {
			t.Fatalf("width %d: list rows %d, %d, %d", tc.width, skills, personas, mcps)
		}
		uitest.AssertWithin(t, e.View(), tc.width, 40, "card frame")
	}
}

func TestCardEditorPreviewChoiceAndFallback(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 40)
	if plain := ansi.Strip(e.View()); strings.Contains(plain, "unavailable") {
		t.Fatalf("default built-in unavailable: %s", plain)
	}
	choices := func(first string) {
		e.SetChoices(
			contracts.CardEditorChoices{
				Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{Attempted: true, Value: []contracts.PuppetChoice{
					{Name: "first", Lines: []string{first, strings.Repeat("界", 100)}},
					{Name: "second", Lines: []string{"SECOND ART"}},
				}},
			},
		)
	}
	choices("FIRST ART")
	e.SetPuppet("first")
	if !strings.Contains(ansi.Strip(e.View()), "FIRST ART") {
		t.Fatal("custom preview missing")
	}
	uitest.AssertWithin(t, e.View(), 80, 40, "wide puppet")
	for e.FocusIndex() != views.FocusPuppet {
		e.CycleFocus(1)
	}
	e.Update(tea.KeyPressMsg{Code: tea.KeySpace})
	e.Update(tea.KeyPressMsg{Code: tea.KeyRight})
	e.Update(tea.KeyPressMsg{Code: tea.KeyEsc})
	if e.Puppet() != "first" || !strings.Contains(ansi.Strip(e.View()), "FIRST ART") {
		t.Fatal("cancel changed preview")
	}
	e.Update(tea.KeyPressMsg{Code: tea.KeySpace})
	e.Update(tea.KeyPressMsg{Code: tea.KeyRight})
	e.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	if e.Puppet() != "second" || !strings.Contains(ansi.Strip(e.View()), "SECOND ART") {
		t.Fatal("confirmation did not change preview")
	}
	e.SetPuppet("first")
	choices("UPDATED")
	if e.Puppet() != "first" || !strings.Contains(ansi.Strip(e.View()), "UPDATED") {
		t.Fatal("registry refresh did not update art")
	}
	e.SetPuppet("missing")
	if !strings.Contains(ansi.Strip(e.View()), "missing (unavailable)") {
		t.Fatal("missing option not indicated")
	}
	e.SetPuppet("first")
	e.CycleFocus(-e.FocusIndex())
	e.SetSize(45, 40)
	plain := ansi.Strip(e.View())
	if !strings.Contains(plain, "first") || strings.Contains(plain, "UPDATED") {
		t.Fatalf("narrow fallback missing: %s", plain)
	}
	uitest.AssertWithin(t, e.View(), 45, 40, "narrow preview")
	e.SetPuppet("missing")
	plain = ansi.Strip(e.View())
	if !strings.Contains(plain, "missing (unavailable)") {
		t.Fatalf("narrow missing preview: %s", plain)
	}
	e.SetSize(35, 40)
	plain = ansi.Strip(e.View())
	if !strings.Contains(plain, "missing ?") {
		t.Fatalf("compact missing preview: %s", plain)
	}
	uitest.AssertWithin(t, e.View(), 35, 40, "compact missing preview")
}

func TestCardEditorTabOrderAndResizePreservesListState(t *testing.T) {
	e := newLayoutEditor(true, true, 20, false)
	e.SetDashboardContext("dashboard", false)
	e.SetSize(80, cardEditorMinRows)
	order := []int{
		views.FocusName,
		views.FocusDriver,
		views.FocusModel,
		views.FocusReasoningEffort,
		views.FocusWorkspace,
		views.FocusSubWorkspaces,
		views.FocusUseTmp,
		views.FocusFaceStyle,
		views.FocusPuppet,
		views.FocusShared,
		views.FocusDashboardControl,
		views.FocusAgentsMD,
		views.FocusSkills,
		views.FocusPersonas,
		views.FocusMCPs,
	}
	for _, want := range order {
		if e.FocusIndex() != want {
			t.Fatalf("forward focus = %d, want %d", e.FocusIndex(), want)
		}
		assertFocusedVisible(t, e, "forward tab", cardEditorMinRows)
		e.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	}
	for _, want := range slices.Backward(order) {
		e.Update(tea.KeyPressMsg{Code: tea.KeyTab, Mod: tea.ModShift})
		if e.FocusIndex() != want {
			t.Fatalf("backward focus = %d, want %d", e.FocusIndex(), want)
		}
	}
	e.SkillList().Select(e.SkillList().Items()[0].GetID())
	e.MCPList().SetSearchQuery("0-")
	e.SetSize(120, 40-views.CoordinatorRows)
	if e.FocusIndex() != views.FocusName {
		t.Fatal("resize changed focus")
	}
	for e.FocusIndex() != views.FocusMCPs {
		e.CycleFocus(-1)
	}
	e.MCPList().SetSearchQuery("0-")
	e.SetSize(80, cardEditorMinRows)
	if e.FocusIndex() != views.FocusMCPs || e.MCPList().SearchQuery != "0-" || len(e.SkillList().AllSelectedIDs()) != 1 {
		t.Fatal("resize lost focus, query or selection")
	}
	assertFocusedVisible(t, e, "resized list", cardEditorMinRows)
}

func TestCardEditorFrameFieldsAndStatus(t *testing.T) {
	e := newLayoutEditor(true, true, 0, false)
	e.SetDashboardContext(strings.Repeat("owner", 30), false)
	e.SetSize(120, 40)
	plain := ansi.Strip(e.View())
	lines := strings.Split(plain, "\n")
	if !strings.HasPrefix(lines[0], "Edit ID Card") || !strings.HasPrefix(lines[1], "Owner: ") || !strings.HasPrefix(lines[2], "╭") {
		t.Fatalf("header outside frame: %s", plain)
	}
	for _, pair := range [][2]string{{"Use Tmp Workspace:", "Face Style:"}, {"Dashboard Control:", "AGENTS.md:"}} {
		first, second := rowOf(plain, pair[0]), rowOf(plain, pair[1])
		if first < 0 || second != first+2 {
			t.Errorf("missing group separation %q -> %q: %d, %d", pair[0], pair[1], first, second)
		}
	}
	for _, pair := range [][2]string{{"Workspace:", "Sub Workspaces:"}, {"Sub Workspaces:", "Use Tmp Workspace:"}, {"Face Style:", "Puppet:"}, {"Puppet:", "Shared:"}, {"Shared:", "Dashboard Control:"}} {
		if a, b := rowOf(plain, pair[0]), rowOf(plain, pair[1]); a < 0 || b != a+1 {
			t.Errorf("wrong field order %q -> %q: %d, %d", pair[0], pair[1], a, b)
		}
	}
	assertEmptyRowBeforeWorkspace(t, plain)
	uitest.AssertWithin(t, e.View(), 120, 40, "long owner")
	e.SetSaving(true)
	if s := ansi.Strip(e.View()); !strings.HasSuffix(s, "Saving...") || !strings.HasPrefix(s, "Edit ID Card") {
		t.Fatal("saving status not outside frame")
	}
	e.SetSaving(false)
	e.MarkSaveCompleted()
	if s := ansi.Strip(e.View()); !strings.HasPrefix(s, "Card saved") || !strings.HasSuffix(s, "Saved: Ctrl+R=reload Esc=back") {
		t.Fatal("saved status not outside frame")
	}
	e = newLayoutEditor(true, true, 0, false)
	e.SetDashboardContext("owner", true)
	e.SetSize(80, cardEditorMinRows)
	if s := ansi.Strip(e.View()); !strings.HasPrefix(s, "ID Card (read-only)") || !strings.HasSuffix(s, "Read-only Tab=next Esc=back") {
		t.Fatal("read-only status not outside frame")
	}
}

func assertEmptyRowBeforeWorkspace(t *testing.T, plain string) {
	t.Helper()
	lines := strings.Split(plain, "\n")
	workspace := rowOf(plain, "Workspace:")
	if workspace < 1 {
		t.Fatalf("workspace row missing:\n%s", plain)
	}
	row := strings.TrimSpace(strings.Split(lines[workspace-1], "│")[1])
	if row != "" {
		t.Errorf("expected empty separator before workspace, got %q:\n%s", row, plain)
	}
}

func TestCardEditorPreviewPreservesArtworkAlignment(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(80, 40)
	if plain := ansi.Strip(e.View()); !strings.Contains(plain, "|| ||") {
		t.Fatalf("default puppet's last row missing:\n%s", plain)
	} else {
		assertEmptyRowBeforeWorkspace(t, plain)
	}
	e.SetChoices(
		contracts.CardEditorChoices{
			Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{
				Attempted: true,
				Value:     []contracts.PuppetChoice{{Name: "custom", Lines: []string{"TOP", "BOTTOM"}}},
			},
		},
	)
	e.SetPuppet("custom")
	plain := ansi.Strip(e.View())
	lines := strings.Split(plain, "\n")
	top, bottom := rowOf(plain, "TOP"), rowOf(plain, "BOTTOM")
	if top < 0 || bottom != top+1 {
		t.Fatalf("custom art rows missing:\n%s", plain)
	}
	if a, b := strings.Index(lines[top], "TOP"), strings.Index(lines[bottom], "BOTTOM"); a != b {
		t.Errorf("custom art starts in different columns: %d and %d:\n%s", a, b, plain)
	}
}

func TestCardEditorHiddenInventoryDoesNotChangeFrame(t *testing.T) {
	for _, hidden := range []string{"personas", "mcps"} {
		t.Run(hidden, func(t *testing.T) {
			e := newLayoutEditor(false, false, 0, false)
			e.SetSize(120, 40)
			before := ansi.Strip(e.View())
			options := make([]contracts.EditorOption, 20)
			for i := range options {
				options[i] = contracts.EditorOption{ID: strconv.Itoa(i), Name: "hidden"}
			}
			choices := contracts.CardEditorChoices{}
			if hidden == "personas" {
				choices.Personas = contracts.ReadResult[[]contracts.EditorOption]{Attempted: true, Value: options}
			} else {
				choices.MCPs = contracts.ReadResult[[]contracts.EditorOption]{Attempted: true, Value: options}
			}
			e.SetChoices(choices)
			if after := ansi.Strip(e.View()); after != before {
				t.Fatalf("hidden inventory changed the frame:\nbefore:\n%s\nafter:\n%s", before, after)
			}
		})
	}
}

func TestCardEditorDashboardControlPrerequisiteFits(t *testing.T) {
	e := newLayoutEditor(true, true, 0, false)
	e.SetSize(80, 40)
	for _, focus := range []int{views.FocusName, views.FocusDashboardControl} {
		if focus == views.FocusDashboardControl {
			e.SetSize(80, cardEditorMinRows)
		}
		for e.FocusIndex() != focus {
			e.CycleFocus(1)
		}
		plain := ansi.Strip(e.View())
		if !strings.Contains(plain, "requires Kankuro MCP") {
			t.Errorf("focus %d: prerequisite clipped:\n%s", focus, plain)
		}
		uitest.AssertWithin(t, e.View(), 80, e.Height, "dashboard control")
	}
}

func TestCardEditorPreviewResolvesSavedReferences(t *testing.T) {
	for _, tc := range []struct{ name, reference, artwork string }{
		{"default", "", "|| ||"},
		{"custom id", "puppet-123", "CUSTOM ART"},
		{"custom name", "custom", "CUSTOM ART"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			e := views.NewCardEditor(views.CardEditorCallbacks{})
			e.LoadEditor(contracts.CardEditorData{CardID: "card", CanEdit: true, Values: contracts.CardValues{Puppet: tc.reference}})
			e.SetChoices(
				contracts.CardEditorChoices{
					Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{
						Attempted: true,
						Value:     []contracts.PuppetChoice{{ID: "puppet-123", Name: "custom", Lines: []string{"CUSTOM ART"}}},
					},
				},
			)
			e.SetSize(80, cardEditorMinRows)
			plain := ansi.Strip(e.View())
			if !strings.Contains(plain, tc.artwork) || strings.Contains(plain, "unavailable") {
				t.Fatalf("reference %q preview:\n%s", tc.reference, plain)
			}
			if got := e.Draft().Values.Puppet; got != tc.reference {
				t.Errorf("draft puppet %q, want %q", got, tc.reference)
			}
			if e.Draft().Changes.Puppet.Present {
				t.Error("preview resolution changed draft")
			}
		})
	}
}

func TestCardEditorUnsizedListsRemainVisible(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	initial := ansi.Strip(e.View())
	for _, text := range []string{"Skills", "Personas", "MCPs", "(no matching items)"} {
		if !strings.Contains(initial, text) {
			t.Errorf("unsized empty editor missing %q:\n%s", text, initial)
		}
	}
	e.SkillList().SetItems([]components.CapabilityItem{layoutItem{label: "initial-skill"}})
	e.PersonaList().SetItems([]components.CapabilityItem{layoutItem{label: "initial-persona"}})
	e.MCPList().SetItems([]components.CapabilityItem{layoutItem{label: "initial-mcp"}})
	plain := ansi.Strip(e.View())
	for _, text := range []string{"Skills", "Personas", "MCPs", "initial-skill", "initial-persona", "initial-mcp"} {
		if !strings.Contains(plain, text) {
			t.Errorf("unsized editor missing %q:\n%s", text, plain)
		}
	}
}

func TestCardEditorPuppetPhotoFrameOnResize(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetDashboardContext("default", false)
	for _, size := range [][2]int{{80, cardEditorMinRows}, {120, 40}, {80, cardEditorMinRows}} {
		e.SetSize(size[0], size[1])
		plain := ansi.Strip(e.View())
		lines := strings.Split(plain, "\n")
		topBorder, bottomBorder, height := "┌────────────┐", "└────────────┘", 7
		if size[1] == 40 {
			topBorder, bottomBorder, height = "┌────────────────┐", "└────────────────┘", 10
		}
		top, bottom := rowOf(plain, topBorder), rowOf(plain, bottomBorder)
		if top < 0 || bottom-top != height-1 {
			t.Fatalf("%dx%d: photo is not a 14x7 frame:\n%s", size[0], size[1], plain)
		}
		if !strings.Contains(plain, "|| ||") {
			t.Fatalf("%dx%d: portrait clipped:\n%s", size[0], size[1], plain)
		}
		for _, line := range lines[top+1 : bottom] {
			if strings.Count(line, "│") != 4 {
				t.Fatalf("%dx%d: broken portrait border: %q", size[0], size[1], line)
			}
		}
		if size[1] == 40 {
			assertEmptyRowBeforeWorkspace(t, plain)
		}
		for _, field := range []string{"Workspace:", "Sub Workspaces:", "Use Tmp Workspace:"} {
			if !strings.Contains(plain, field) {
				t.Errorf("%dx%d: %s not visible on opening:\n%s", size[0], size[1], field, plain)
			}
		}
		uitest.AssertWithin(t, e.View(), size[0], size[1], "portrait on resize")
	}
}

func TestCardEditorFaceStyleFocusKeepsFullPuppetPhoto(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetSize(120, 40)
	loadEditor(e, config.IDCard{ID: "c1", Puppet: "cat"})
	for e.FocusIndex() != views.FocusUseTmp {
		pressKey(e, tea.KeyTab, 1)
	}
	const topBorder = "┌────────────────┐"
	const bottomBorder = "└────────────────┘"
	before := rowOf(ansi.Strip(e.View()), topBorder)
	if before < 0 {
		t.Fatal("full puppet photo missing before focusing Face Style")
	}
	assertPhoto := func(action string) {
		t.Helper()
		plain := ansi.Strip(e.View())
		if rowOf(plain, topBorder) != before || rowOf(plain, bottomBorder) != before+9 {
			t.Fatalf("full puppet photo changed after %s:\n%s", action, plain)
		}
	}
	pressKey(e, tea.KeyTab, 1)
	if e.FocusIndex() != views.FocusFaceStyle {
		t.Fatal("Tab did not focus Face Style")
	}
	assertPhoto("focusing Face Style")

	style := strings.Repeat("w", 100) + "end"
	e.Update(tea.PasteMsg{Content: style})
	if !strings.Contains(ansi.Strip(e.View()), "wwwend") || e.Draft().Values.FaceStyle != style {
		t.Fatal("Face Style did not keep the full value and show the end while editing")
	}
	assertPhoto("editing Face Style")
	e.SetSize(80, 40)
	assertPhoto("resizing while editing Face Style")
	if !strings.Contains(ansi.Strip(e.View()), "wwwend") {
		t.Fatal("end of the Face Style value disappeared after resize")
	}
	pressKey(e, tea.KeyTab, 1)
	assertPhoto("leaving Face Style")
}

func TestCardEditorPuppetPhotoCentersAndClipsArt(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.SetChoices(
		contracts.CardEditorChoices{
			Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{Attempted: true, Value: []contracts.PuppetChoice{
				{Name: "dot", Lines: []string{"X"}}, {Name: "wide", Lines: []string{strings.Repeat("界", 20)}},
			}},
		},
	)
	e.SetPuppet("dot")
	e.SetSize(120, 40)
	plain := ansi.Strip(e.View())
	lines := strings.Split(plain, "\n")
	top, dot := rowOf(plain, "┌────────────────┐"), rowOf(plain, "X")
	if dot-top != 4 {
		t.Fatalf("art not vertically centered:\n%s", plain)
	}
	photoPrefix, _, photoFound := strings.Cut(lines[top], "┌")
	dotPrefix, _, dotFound := strings.Cut(lines[dot], "X")
	if !photoFound || !dotFound {
		t.Fatal("photo or artwork missing")
	}
	photoStart := ansi.StringWidth(photoPrefix)
	dotColumn := ansi.StringWidth(dotPrefix)
	if offset := dotColumn - photoStart; offset < 8 || offset > 9 {
		t.Fatalf("art not horizontally centered (offset %d):\n%s", offset, plain)
	}
	e.SetPuppet("wide")
	plain = ansi.Strip(e.View())
	if !strings.Contains(plain, strings.Repeat("界", 8)) || strings.Contains(plain, strings.Repeat("界", 9)) {
		t.Fatalf("wide art not clipped to photo:\n%s", plain)
	}
	uitest.AssertWithin(t, e.View(), 120, 40, "wide framed puppet")
}

func TestCardEditorScrolledResizeKeepsPhotoWhole(t *testing.T) {
	e := views.NewCardEditor(views.CardEditorCallbacks{})
	e.LoadEditor(contracts.CardEditorData{CardID: "shared", DashboardID: "owner", CanEdit: true,
		Values: contracts.CardValues{Puppet: "kankuro", Shared: true}})
	e.SetSize(120, 44)
	for e.FocusIndex() != views.FocusDashboardControl {
		e.Update(tea.KeyPressMsg{Code: tea.KeyTab})
	}
	e.SetSize(80, cardEditorMinRows)
	if e.FocusIndex() != views.FocusDashboardControl {
		t.Fatal("resize changed focus")
	}
	assertFocusedVisible(t, e, "dashboard control after resize", cardEditorMinRows)
	assertPhotoWholeOrAbsent(t, ansi.Strip(e.View()))
	// Exercise both directions through the scroll boundary, including the row
	// replaced by the up/down indicators.
	for _, direction := range []int{1, -1} {
		for range views.FocusCount * 2 {
			assertFocusedVisible(t, e, "scrolling through photo", cardEditorMinRows)
			plain := ansi.Strip(e.View())
			assertPhotoWholeOrAbsent(t, plain)
			e.CycleFocus(direction)
		}
	}
	e.SetSize(120, 44)
	assertEmptyRowBeforeWorkspace(t, ansi.Strip(e.View()))
}

func assertPhotoWholeOrAbsent(t *testing.T, plain string) {
	t.Helper()
	lines := strings.Split(plain, "\n")
	top, bottom := rowOf(plain, "┌────────────┐"), rowOf(plain, "└────────────┘")
	height := 7
	if top < 0 && bottom < 0 {
		top, bottom = rowOf(plain, "┌────────────────┐"), rowOf(plain, "└────────────────┘")
		height = 10
	}
	if top < 0 && bottom < 0 {
		if strings.Contains(plain, "|| ||") || strings.Contains(plain, "/|||||\\") {
			t.Fatalf("partial puppet artwork without photo frame:\n%s", plain)
		}
		for _, line := range lines {
			if strings.Count(line, "│") > 2 {
				t.Fatalf("partial photo border:\n%s", plain)
			}
		}
		return
	}
	if top < 0 || bottom-top != height-1 {
		t.Fatalf("partial photo frame:\n%s", plain)
	}
	for _, line := range lines[top+1 : bottom] {
		if strings.Count(line, "│") != 4 {
			t.Fatalf("incomplete photo border:\n%s", plain)
		}
	}
}

func TestCardEditorPreviewPuppetIDPrecedesName(t *testing.T) {
	choices := []contracts.PuppetChoice{
		{ID: "builtin:cat", Name: "cat", Builtin: true},
		{
			ID:     "custom-id",
			Name:   "builtin:cat",
			Raster: contracts.PuppetRaster{Width: 1, Height: 2, Pixels: []uint32{0xff0000ff, 0x0000ffff}},
		},
	}
	for _, tc := range []struct{ reference, want, absent string }{{"builtin:cat", "|  ^  |", "▀"}, {"custom-id", "▀", "|  ^  |"}} {
		t.Run(tc.reference, func(t *testing.T) {
			e := views.NewCardEditor(views.CardEditorCallbacks{})
			e.LoadEditor(contracts.CardEditorData{CardID: "card", CanEdit: true, Values: contracts.CardValues{Puppet: tc.reference}})
			e.SetChoices(
				contracts.CardEditorChoices{Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{Attempted: true, Value: choices}},
			)
			e.SetSize(80, cardEditorMinRows)
			output := ansi.Strip(e.View())
			if !strings.Contains(output, tc.want) || strings.Contains(output, tc.absent) {
				t.Fatalf("preview %q:\n%s", tc.reference, output)
			}
		})
	}
}

func TestPuppetRasterFitsCardAndPhotoIndependently(t *testing.T) {
	raster := contracts.PuppetRaster{Width: 24, Height: 8, Pixels: make([]uint32, 24*8)}
	for i := range raster.Pixels {
		raster.Pixels[i] = 0xff0000ff
	}
	list := components.NewCardList(components.CardListCallbacks{})
	list.SetSize(40, components.CardDelegateHeight)
	list.SetRows([]models.CardRow{{Name: "Card", PuppetRaster: raster}})
	card := ansi.Strip(list.View())
	if !strings.Contains(card, strings.Repeat("▀", 10)) || strings.Contains(card, strings.Repeat("▀", 11)) {
		t.Fatalf("expected 10 dashboard art columns:\n%s", card)
	}
	editor := views.NewCardEditor(views.CardEditorCallbacks{})
	editor.LoadEditor(contracts.CardEditorData{CardID: "card", CanEdit: true, Values: contracts.CardValues{Puppet: "wide"}})
	editor.SetChoices(contracts.CardEditorChoices{Puppets: contracts.ReadResult[[]contracts.PuppetChoice]{
		Attempted: true, Value: []contracts.PuppetChoice{{ID: "wide", Name: "Wide puppet", Raster: raster}},
	}})
	editor.SetSize(120, 40)
	photo := ansi.Strip(editor.View())
	if !strings.Contains(photo, strings.Repeat("▀", 16)) || strings.Contains(photo, strings.Repeat("▀", 17)) {
		t.Fatalf("expected 16 editor art columns:\n%s", photo)
	}
}

func TestCardEditorPreviewPreservesFocusedFields(t *testing.T) {
	e := newLayoutEditor(false, false, 20, false)
	setEditorData(e, editorTestData{Workspaces: []config.Workspace{{ID: "sub", Name: "project-backend"}}})
	loadEditor(e, config.IDCard{ID: "card", Puppet: "cat", SubWorkspaceIDs: []string{"sub"}})
	e.SetSize(80, 24-views.CoordinatorRows)
	for e.FocusIndex() != views.FocusSubWorkspaces {
		e.CycleFocus(1)
	}
	out := ansi.Strip(e.View())
	for _, want := range []string{"project-backend", "ctrl+e=sources", "ctrl+x=clear"} {
		if !strings.Contains(out, want) {
			t.Fatalf("missing %q:\n%s", want, out)
		}
	}
	e.SetSize(80, 30-views.CoordinatorRows)
	for e.FocusIndex() != views.FocusDashboardControl {
		e.CycleFocus(1)
	}
	out = ansi.Strip(e.View())
	if !strings.Contains(out, "requires Kankuro MCP") {
		t.Fatalf("control hint clipped:\n%s", out)
	}
	uitest.AssertWithin(t, e.View(), 80, 30-views.CoordinatorRows, "focused control")
}

func TestCardEditorUnfocusedSubWorkspaceShortcutFits(t *testing.T) {
	e := newLayoutEditor(false, false, 20, false)
	setEditorData(e, editorTestData{Workspaces: []config.Workspace{{ID: "sub", Name: "abcdefghijklmnopqrstuvwx-project-backend"}}})
	loadEditor(e, config.IDCard{ID: "card", Puppet: "cat", SubWorkspaceIDs: []string{"sub"}})
	e.SetSize(80, 30-views.CoordinatorRows)
	for line := range strings.SplitSeq(ansi.Strip(e.View()), "\n") {
		if strings.Contains(line, "Sub Workspaces:") {
			if !strings.Contains(line, " (ctrl+e=sources)") {
				t.Errorf("workspace action lost: %s", line)
			}
			return
		}
	}
	t.Fatal("workspace field missing")
}

func TestCardEditorUnfocusedPrimaryWorkspaceShortcutFits(t *testing.T) {
	e := newLayoutEditor(false, false, 20, false)
	setEditorData(e, editorTestData{Workspaces: []config.Workspace{{ID: "ws", Name: "abcdefghijklmnopqrstuvwx-project-backend"}}})
	loadEditor(e, config.IDCard{ID: "card", Puppet: "cat", WorkspaceID: "ws"})
	e.SetSize(80, 30-views.CoordinatorRows)
	for line := range strings.SplitSeq(ansi.Strip(e.View()), "\n") {
		if strings.Contains(line, "Workspace: abc") {
			if !strings.Contains(line, " (ctrl+e=sources)") {
				t.Fatalf("workspace shortcut clipped: %s", line)
			}
			return
		}
	}
	t.Fatal("workspace field missing")
}
