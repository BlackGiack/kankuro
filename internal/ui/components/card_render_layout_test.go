package components_test

import (
	"fmt"
	"strings"
	"testing"

	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/uitest"
)

// renderedCardHeight is the line count of a correctly laid-out card: the face
// box (FaceBoxHeight) plus the top and bottom border.
const renderedCardHeight = components.FaceBoxHeight + 2

func builtinPuppets(t *testing.T) []config.Puppet {
	t.Helper()
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list puppets: %v", err)
	}
	return puppets
}

func cardWithSkills(names []string) (config.IDCard, []config.Skill) {
	card := config.IDCard{Name: "Master mind", Driver: "claude", Puppet: "cat"}
	var skills []config.Skill
	for i, n := range names {
		id := fmt.Sprintf("skill-%d", i)
		skills = append(skills, config.Skill{ID: id, Name: n})
		card.SkillIDs = append(card.SkillIDs, id)
	}
	return card, skills
}

// assertIntactCard fails if the rendered card is not a clean rectangle of the
// expected height. A row wider than the card's inner width makes the outer
// border wrap it, which shows up as ragged line widths and extra lines - the
// face box's art spilling onto new lines at the left edge.
func assertIntactCard(t *testing.T, out, label string) {
	t.Helper()
	uitest.AssertExactRect(t, out, ansi.StringWidth(strings.SplitN(out, "\n", 2)[0]), renderedCardHeight, label)
}

// TestRenderCardItemStaysIntactAcrossWidths is the regression test for the
// card that shattered only for particular skill sets at particular list
// widths: each pill ends in two columns of whitespace, lipgloss word-wrap
// leaves whitespace hanging past the box edge, and when the edge fell inside
// those two columns the pill row came out 1-2 columns too wide.
//
// The first set is the exact card that was reported (it broke at list widths
// 50, 51 and 63); the others shift the pill boundaries so the sweep covers
// many edge positions, not just one.
func TestRenderCardItemStaysIntactAcrossWidths(t *testing.T) {
	puppets := builtinPuppets(t)
	sets := [][]string{
		{"architecture", "clean-code", "golang", "plan-writing"},
		{"architecture", "clean-code", "api-patterns", "plan-writing"},
		{"architecture", "golang", "plan-writing"},
		{"architecture", "clean-code", "golang", "plan-writing", "api-patterns"},
		{"a", "bb", "ccc", "dddd", "eeeee", "ffffff"},
		{"golang"},
		{"日本語のスキル", "clean-code", "golang"},
		nil,
	}
	for _, names := range sets {
		card, skills := cardWithSkills(names)
		for _, selected := range []bool{false, true} {
			for width := components.CardListMinWidth; width <= 160; width++ {
				out := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, skills, nil, puppets)[0], selected, width)
				label := fmt.Sprintf("skills=%v selected=%v width=%d", names, selected, width)
				assertIntactCard(t, out, label)
			}
		}
	}
}

// TestRenderCardItemSummarisesPillsThatDoNotFit checks the "+N" summary:
// capabilities that do not fit are counted and wider cards can show all names.
func TestRenderCardItemSummarisesPillsThatDoNotFit(t *testing.T) {
	puppets := builtinPuppets(t)
	names := []string{"architecture", "clean-code", "golang", "plan-writing", "api-patterns", "rust-pro"}
	card, skills := cardWithSkills(names)

	rows := cardRowsFromConfig([]config.IDCard{card}, skills, nil, puppets)
	narrow := ansi.Strip(components.RenderCardItem(rows[0], false, 30))
	wide := ansi.Strip(components.RenderCardItem(rows[0], false, 160))

	shown := 0
	for _, name := range []string{"arch", "clean", "golang", "plan", "api", "rust"} {
		if strings.Contains(narrow, name) {
			shown++
		}
		if !strings.Contains(wide, name) {
			t.Errorf("wide card missing %q:\n%s", name, wide)
		}
	}
	if want := fmt.Sprintf("+%d", len(names)-shown); shown == len(names) || !strings.Contains(narrow, want) {
		t.Errorf("narrow card shows %d of %d skills, expected %q:\n%s", shown, len(names), want, narrow)
	}
	if strings.Contains(wide, "+") {
		t.Errorf("wide card has room for every skill:\n%s", wide)
	}
}

func TestRenderCardItemRemeasuresTwoDigitOverflow(t *testing.T) {
	names := []string{"wide", "next", "s002", "s003", "s004", "s005", "s006", "s007", "s008", "s009", "s010"}
	card, skills := cardWithSkills(names)
	row := cardRowsFromConfig([]config.IDCard{card}, skills, nil, nil)[0]
	out := components.RenderCardItem(row, false, 13)
	assertIntactCard(t, out, "two-digit overflow")
	plain := ansi.Strip(out)
	if !strings.Contains(plain, "wide") || strings.Contains(plain, "next") || strings.Count(plain, "+10") != 1 {
		t.Fatalf("card should trade the second label for a two-digit summary:\n%s", plain)
	}
	plain = ansi.Strip(components.RenderCardItem(row, false, 9))
	if !strings.Contains(plain, "+11") {
		t.Fatalf("3-column text area should show an unpadded summary:\n%s", plain)
	}
}

// TestRenderCardItemClipsOversizedPuppet covers the face box's half of the
// row: puppets can come from user puppet sources, and art wider than the box
// used to widen the row and shatter the card exactly like the pill overflow.
func TestRenderCardItemClipsOversizedPuppet(t *testing.T) {
	wide := config.Puppet{
		ID:    "wide",
		Name:  "wide",
		Lines: []string{"<==================>", "|  much too wide   |", "<==================>"},
	}
	card, skills := cardWithSkills([]string{"golang"})
	card.Puppet = "wide"
	for width := components.CardListMinWidth; width <= 120; width++ {
		out := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, skills, nil, []config.Puppet{wide})[0], false, width)
		assertIntactCard(t, out, fmt.Sprintf("oversized puppet width=%d", width))
	}
}

// TestRenderCardItemSanitisesUserText: tabs, line breaks and escapes in a
// card's name, driver, model and skill names must not change the card's shape.
// lipgloss expands a tab to four columns after the text was fitted, so a name
// of 18 tab-separated letters is 18 columns to the fitting code and 57 to the
// terminal. Seen to fail with DisplayText removed from the name line.
func TestRenderCardItemSanitisesUserText(t *testing.T) {
	puppets := builtinPuppets(t)
	messy := "a\tb\tc\td\te\tf\tg\th\ti\tj\nk\r\x1b[31ml\x1b[0m"
	card, skills := cardWithSkills([]string{messy, "clean-code"})
	card.Name, card.Driver, card.Model = messy, messy, messy
	for width := components.CardListMinWidth; width <= 160; width++ {
		out := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, skills, nil, puppets)[0], false, width)
		assertIntactCard(t, out, fmt.Sprintf("width=%d", width))
		if strings.ContainsAny(ansi.Strip(out), "\t\r") {
			t.Fatalf("width=%d: a control character reached the output: %q", width, ansi.Strip(out))
		}
	}
}

func TestCardListUsesBalancedCellGuttersAcrossSelectionAndFiltering(t *testing.T) {
	for _, width := range []int{44, 60, 100} {
		list := components.NewCardList(components.CardListCallbacks{})
		puppets := builtinPuppets(t)
		list.SetRows(cardRowsFromConfig([]config.IDCard{
			{ID: "one", Name: "First", Driver: "cat", Puppet: "kankuro"},
			{ID: "two", Name: "Second", Driver: "cat", Puppet: "kankuro"},
		}, nil, nil, puppets))
		list.SetSize(width, 30)
		for _, state := range []struct {
			name        string
			selectIndex int
			query       string
		}{
			{name: "first selected", selectIndex: 0},
			{name: "second selected", selectIndex: 1},
			{name: "filtered", selectIndex: 0, query: "Second"},
		} {
			list.Select(state.selectIndex)
			list.SetSearchQuery(state.query)
			out := ansi.Strip(list.View())
			for line := range strings.SplitSeq(out, "\n") {
				leftAt, rightAt := strings.Index(line, "╭"), strings.LastIndex(line, "╮")
				if leftAt < 0 || rightAt < 0 {
					continue
				}
				left := ansi.StringWidth(line[:leftAt])
				right := width - ansi.StringWidth(line[:rightAt+len("╮")])
				if left != 2 || right != 2 {
					t.Errorf("%s width=%d: card gutters left=%d right=%d, want 2/2:\n%s", state.name, width, left, right, out)
				}
				break
			}
		}
	}
}

func TestCardItemNarrowWidthsRemainBounded(t *testing.T) {
	row := cardRowsFromConfig([]config.IDCard{{Name: "Long card name", Driver: "driver", Puppet: "cat"}}, nil, nil, nil)[0]
	for width := 8; width < 46; width++ {
		out := components.RenderCardItem(row, true, width)
		for line := range strings.SplitSeq(out, "\n") {
			if ansi.StringWidth(line) > width-2 {
				t.Fatalf("width %d overflow: %q", width, line)
			}
		}
	}
}

func TestCardWithoutCapabilitiesKeepsDelegateHeight(t *testing.T) {
	row := cardRowsFromConfig([]config.IDCard{{Name: "Card", Puppet: "cat"}}, nil, nil, nil)[0]
	for width := 18; width <= 50; width++ {
		out := components.RenderCardItem(row, false, width)
		if got := len(strings.Split(out, "\n")); got != components.CardDelegateHeight {
			t.Fatalf("width %d: got %d rows, want %d:\n%s", width, got, components.CardDelegateHeight, out)
		}
	}
}

func TestCardReasoningEffortClippedAndSanitized(t *testing.T) {
	card := config.IDCard{
		Name:            "Card",
		Driver:          "codex",
		Model:           "gpt-6",
		ReasoningEffort: "高\t\x1b[31m" + strings.Repeat("理由", 40) + "\nEND",
	}
	row := cardRowsFromConfig([]config.IDCard{card}, nil, nil, nil)[0]
	out := components.RenderCardItem(row, false, components.CardListMinWidth)
	assertIntactCard(t, out, "long reasoning effort")
	plain := ansi.Strip(out)
	if strings.ContainsAny(plain, "\t\r\x1b") || strings.Contains(plain, "END") || !strings.Contains(plain, "gpt (高 理由") {
		t.Fatalf("effort was not sanitized and clipped: %q", plain)
	}
}
