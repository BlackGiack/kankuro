package components_test

import (
	"fmt"
	"strconv"
	"strings"
	"testing"
	"unicode/utf8"

	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/uitest"
)

func TestCardList_New(t *testing.T) {
	callbacks := components.CardListCallbacks{
		OnSelect: func(string) tea.Cmd {
			return nil
		},
		OnEdit: func(string) tea.Cmd {
			return nil
		},
		OnDelete: func(string) {},
	}

	c := components.NewCardList(callbacks)
	if c == nil {
		t.Fatal("NewCardList returned nil")
	}

	// Check initial state
	if c.Focused {
		t.Error("CardList should not be focused initially")
	}
}

func TestCardList_SetCards(t *testing.T) {
	callbacks := components.CardListCallbacks{}
	c := components.NewCardList(callbacks)

	cards := []config.IDCard{
		{ID: "1", Name: "Card 1"},
		{ID: "2", Name: "Card 2"},
	}
	skills := []config.Skill{}
	personas := []config.Persona{}

	c.SetRows(cardRowsFromConfig(cards, skills, personas, nil))

	// Verify internal state updated
	if len(c.Cards()) != 2 {
		t.Errorf("Expected 2 cards, got %d", len(c.Cards()))
	}
}

func TestCardList_SetSearchQuery(t *testing.T) {
	callbacks := components.CardListCallbacks{}
	c := components.NewCardList(callbacks)

	cards := []config.IDCard{
		{ID: "1", Name: "Alpha"},
		{ID: "2", Name: "Beta"},
		{ID: "3", Name: "Gamma"},
	}

	c.SetRows(cardRowsFromConfig(cards, nil, nil, nil))

	// No filter
	filtered := c.FilteredCards()
	if len(filtered) != 3 {
		t.Errorf("Expected 3 cards without filter, got %d", len(filtered))
	}

	// With filter
	c.SetSearchQuery("al")
	filtered = c.FilteredCards()
	if len(filtered) != 1 {
		t.Errorf("Expected 1 card matching 'al', got %d", len(filtered))
	}
	if len(filtered) > 0 && filtered[0].ID != "1" {
		t.Errorf("Expected card ID '1', got '%s'", filtered[0].ID)
	}
}

func TestCardList_Selected(t *testing.T) {
	callbacks := components.CardListCallbacks{}
	c := components.NewCardList(callbacks)

	// No selection
	_, ok := c.Selected()
	if ok {
		t.Error("Selected should return false when no selection")
	}

	// Set cards and select first
	cards := []config.IDCard{
		{ID: "1", Name: "Test"},
	}
	c.SetRows(cardRowsFromConfig(cards, nil, nil, nil))
	c.Select(0)

	card, ok := c.Selected()
	if !ok {
		t.Error("Selected should return true when item selected")
	}
	if card.ID != "1" {
		t.Errorf("Expected card ID '1', got '%s'", card.ID)
	}
}

func TestRenderCardItem(t *testing.T) {
	card := config.IDCard{
		ID:     "1",
		Name:   "Test Card",
		Driver: "claude",
		Model:  "claude-3",
		Puppet: "kankuro",
	}

	skills := []config.Skill{
		{ID: "s1", Name: "Skill1"},
	}
	personas := []config.Persona{
		{ID: "p1", Name: "Persona1"},
	}

	// Render unselected
	row := cardRowsFromConfig([]config.IDCard{card}, skills, personas, nil)[0]
	output := components.RenderCardItem(row, false, 50)
	if output == "" {
		t.Error("RenderCardItem returned empty string")
	}

	// Render selected
	outputSel := components.RenderCardItem(row, true, 50)
	if outputSel == "" {
		t.Error("RenderCardItem (selected) returned empty string")
	}

	// Selected should be different (different border color)
	if output == outputSel {
		t.Error("Selected and unselected should render differently")
	}
}

func TestRenderCardItemWithPills(t *testing.T) {
	// Test with skills and personas
	card := config.IDCard{
		ID:         "1",
		Name:       "Test Card",
		Driver:     "claude",
		Model:      "claude-3",
		Puppet:     "kankuro",
		SkillIDs:   []string{"s1", "s2"},
		PersonaIDs: []string{"p1"},
	}

	skills := []config.Skill{
		{ID: "s1", Name: "Skill1"},
		{ID: "s2", Name: "Skill2"},
	}
	personas := []config.Persona{
		{ID: "p1", Name: "Persona1"},
	}

	output := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, skills, personas, nil)[0], false, 50)

	// Should contain skill and persona pills
	if !strings.Contains(output, "Skill1") {
		t.Error("Expected skill pill 'Skill1' in output")
	}
	if !strings.Contains(output, "Skill2") {
		t.Error("Expected skill pill 'Skill2' in output")
	}
	if !strings.Contains(output, "Persona1") {
		t.Error("Expected persona pill 'Persona1' in output")
	}
}

func TestRenderCardItemWithEmptyPuppet(t *testing.T) {
	// Test with empty puppet - should use default
	card := config.IDCard{
		ID:     "1",
		Name:   "Test Card",
		Driver: "claude",
		Model:  "claude-3",
		Puppet: "", // Empty puppet
	}

	output := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, nil, nil, nil)[0], false, 50)

	// Should not be empty - should render default puppet
	if output == "" {
		t.Error("RenderCardItem with empty puppet should still render")
	}
}

func TestRenderCardItemNoCapabilities(t *testing.T) {
	card := config.IDCard{
		ID:     "1",
		Name:   "Test Card",
		Driver: "claude",
		Model:  "claude-3",
		Puppet: "kankuro",
	}

	// Empty skills and personas
	output := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, nil, nil, nil)[0], false, 50)

	// Should show "no capabilities" message
	if !strings.Contains(output, "no capabilities") {
		t.Error("Expected 'no capabilities' message when no skills/personas")
	}
}

func TestRenderCardItem_MultibyteName(t *testing.T) {
	card := config.IDCard{
		ID:     "1",
		Name:   "日本語のとても長いカード名前テスト",
		Driver: "claude",
		Model:  "claude-3",
		Puppet: "kankuro",
	}

	output := components.RenderCardItem(cardRowsFromConfig([]config.IDCard{card}, nil, nil, nil)[0], false, 30)

	if !utf8.ValidString(output) {
		t.Fatalf("output is not valid UTF-8: %q", output)
	}
	if strings.ContainsRune(output, '\uFFFD') {
		t.Errorf("output contains a replacement rune, name was cut mid-rune: %q", output)
	}
}

func TestCardListRenderedHeight(t *testing.T) {
	rows := cardRowsFromConfig([]config.IDCard{{ID: "1", Name: "Alpha"}}, nil, nil, nil)
	rows[0].SkillNames = []string{"非常に長い能力の名前"}
	for _, selected := range []bool{false, true} {
		for _, width := range []int{36, 46, 80} {
			if h := lipgloss.Height(components.RenderCardItem(rows[0], selected, width)); h != components.CardDelegateHeight {
				t.Fatalf("width %d selected %v: height %d", width, selected, h)
			}
		}
	}
}

func TestCardListPaginationCapacity(t *testing.T) {
	cards := []config.IDCard{{ID: "1", Name: "Alpha"}, {ID: "2", Name: "Beta"}, {ID: "3", Name: "Gamma"}, {ID: "4", Name: "Delta"}}
	rows := cardRowsFromConfig(cards, nil, nil, nil)
	for _, tc := range []struct{ height, count, pages int }{{13, 1, 4}, {14, 2, 2}, {20, 2, 2}, {21, 3, 2}} {
		t.Run(strconv.Itoa(tc.height), func(t *testing.T) {
			c := components.NewCardList(components.CardListCallbacks{})
			c.SetSize(46, tc.height)
			c.SetRows(rows)
			page, pages := c.Pages()
			if page != 1 || pages != tc.pages {
				t.Fatalf("pages %d/%d", page, pages)
			}
			view := ansi.Strip(c.View())
			for i, card := range cards {
				if strings.Contains(view, card.Name) != (i < tc.count) {
					t.Errorf("card %s visibility in %q", card.Name, view)
				}
			}
			if n := strings.Count(view, "╭"); n != tc.count {
				t.Errorf("got %d card top borders", n)
			}
			if n := strings.Count(view, "╰"); n != tc.count {
				t.Errorf("got %d card bottom borders", n)
			}
		})
	}
}

func TestCardListSelectionAfterRefreshAndFilter(t *testing.T) {
	c := components.NewCardList(components.CardListCallbacks{})
	c.SetSize(46, 14)
	rows := cardRowsFromConfig([]config.IDCard{{ID: "1", Name: "Alpha"}, {ID: "2", Name: "Beta"}, {ID: "3", Name: "Gamma"}}, nil, nil, nil)
	c.SetRows(rows)
	c.Select(2)
	c.SetSize(46, 21)
	c.SetRows(rows)
	if selected, ok := c.Selected(); !ok || selected.ID != "3" {
		t.Fatalf("selection after resize and refresh: %v %v", selected, ok)
	}
	c.SetSearchQuery("beta")
	if selected, ok := c.Selected(); !ok || selected.ID != "2" {
		t.Fatalf("selection after filtering: %v %v", selected, ok)
	}
	c.SetSearchQuery("no match")
	if _, ok := c.Selected(); ok {
		t.Fatal("selection exists for empty results")
	}
	c.SetSearchQuery("")
	if _, ok := c.Selected(); !ok {
		t.Fatal("missing selection after clearing filter")
	}
}

func TestCardListResizePreservesSelectionAndArtworkBudget(t *testing.T) {
	raster := contracts.PuppetRaster{Width: 16, Height: 16, Pixels: make([]uint32, 256)}
	for i := range raster.Pixels {
		raster.Pixels[i] = 0xff0000ff
	}
	textRow := "[12345678901234]"
	textArt := []string{textRow, textRow, textRow, textRow, textRow, textRow, textRow, textRow}
	cards := []models.CardRow{
		{ID: "one", Name: "First", PuppetRaster: raster},
		{ID: "two", Name: "Second", PuppetBuiltin: true, PuppetName: "cat"},
		{ID: "three", Name: "Third", PuppetName: "custom", PuppetLines: textArt},
	}
	list := components.NewCardList(components.CardListCallbacks{})
	list.SetRows(cards)
	list.Select(1)
	for _, tc := range []struct{ width, height, art int }{{28, 17, 7}, {45, 37, 16}, {28, 21, 7}} {
		list.SetSize(tc.width, tc.height)
		if selected, ok := list.Selected(); !ok || selected.ID != "two" {
			t.Fatalf("selection changed on resize: %+v", selected)
		}
		list.Select(0)
		view := ansi.Strip(list.View())
		if !strings.Contains(view, strings.Repeat("▀", tc.art)) {
			t.Errorf("%dx%d missing %d-column art:\n%s", tc.width, tc.height, tc.art, view)
		}
		if tc.art == 16 && strings.Count(view, textRow) != len(textArt) {
			t.Errorf("%dx%d missing full text artwork:\n%s", tc.width, tc.height, view)
		}
		list.Select(1)
		list.SetRows(cards)
		if selected, ok := list.Selected(); !ok || selected.ID != "two" {
			t.Fatalf("selection changed on resize/refresh: %+v", selected)
		}
	}
}

func TestCardOmitsBuiltinArtworkWhenTooNarrow(t *testing.T) {
	card := models.CardRow{ID: "cat", Name: "Cat", PuppetName: "cat", PuppetBuiltin: true}
	out := ansi.Strip(components.RenderCardItem(card, false, 24))
	if strings.Contains(out, "o o") || !strings.Contains(out, "Cat") {
		t.Fatalf("narrow card should omit the portrait and keep the text:\n%s", out)
	}
}

func TestCardListReflowsCapabilitiesOnResize(t *testing.T) {
	var names []string
	for i := range 15 {
		names = append(names, fmt.Sprintf("cap-%02d", i))
	}
	list := components.NewCardList(components.CardListCallbacks{})
	list.SetSize(45, 14)
	list.SetRows([]models.CardRow{
		{ID: "one", Name: "First"},
		{ID: "two", Name: "Second"},
		{ID: "three", Name: "Capabilities", PuppetName: "cat", PuppetBuiltin: true, SkillNames: names[:6], PersonaNames: names[6:]},
	})
	list.Select(2)
	for _, tc := range []struct {
		height, cardHeight, page, pages, shown, lastRow int
	}{
		{14, 7, 2, 2, 5, 5},
		{37, 10, 1, 1, 9, 8},
		{14, 7, 2, 2, 5, 5},
	} {
		list.SetSize(45, tc.height)
		if selected, ok := list.Selected(); !ok || selected.ID != "three" {
			t.Fatalf("height %d: selected card changed: %+v", tc.height, selected)
		}
		if p, n := list.Pages(); p != tc.page || n != tc.pages {
			t.Fatalf("height %d: page %d/%d, want %d/%d", tc.height, p, n, tc.page, tc.pages)
		}
		cardLines := capabilityCardLines(t, list.View(), tc.cardHeight)
		out := strings.Join(cardLines, "\n")
		uitest.AssertExactRect(t, out, ansi.StringWidth(cardLines[0]), tc.cardHeight, "capability card")
		for i, name := range names {
			if strings.Contains(out, name) != (i < tc.shown) {
				t.Errorf("height %d: unexpected visibility of %q:\n%s", tc.height, name, out)
			}
		}
		summary := fmt.Sprintf("+%d", len(names)-tc.shown)
		if strings.Count(out, "+") != 1 || !strings.Contains(cardLines[tc.lastRow], names[tc.shown-1]) ||
			!strings.Contains(cardLines[tc.lastRow], summary) || !strings.Contains(cardLines[tc.cardHeight-1], "╯") {
			t.Errorf("height %d: expected %q after the last visible label in a complete card:\n%s", tc.height, summary, out)
		}
	}
}

func capabilityCardLines(t *testing.T, view string, cardHeight int) []string {
	t.Helper()
	lines := strings.Split(ansi.Strip(view), "\n")
	for i, line := range lines {
		if i > 0 && i-1+cardHeight <= len(lines) && strings.Contains(line, "Capabilities") {
			return lines[i-1 : i-1+cardHeight]
		}
	}
	t.Fatalf("missing complete capability card of height %d:\n%s", cardHeight, view)
	return nil
}

func TestCardMetadataReasoningEffort(t *testing.T) {
	for _, tc := range []struct{ name, model, effort, want string }{
		{"configured", "gpt-6", "high", "codex | gpt-6 (high)"},
		{"omitted", "gpt-6", "", "codex | gpt-6"},
		{"whitespace", "gpt-6", " \t\n", "codex | gpt-6"},
		{"default model", "", "high", "codex | (high)"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			rows := models.CardRows(
				[]contracts.CardSummary{{Name: "Card", Driver: "codex", Model: tc.model, ReasoningEffort: tc.effort}},
				contracts.DisplayChoices{},
			)
			out := ansi.Strip(components.RenderCardItem(rows[0], false, 80))
			line := strings.Split(out, "\n")[2]
			content := strings.TrimSpace(strings.Split(line, "│")[1])
			if content != tc.want {
				t.Fatalf("metadata = %q, want %q; output:\n%s", content, tc.want, out)
			}
		})
	}
}

func TestCardMetadataReservesSpaceForEffort(t *testing.T) {
	for _, tc := range []struct {
		width                       int
		driver, model, effort, want string
	}{
		{80, "codex", "gpt-6-sol", "high", "codex | gpt-6-sol (high)"},
		{25, "codex", "gpt-6-sol", "high", "gpt (high)"},
		{30, "codex", "gpt-6-sol", "high", "gpt-6 (high)"},
		{25, "codex", "", "high", "cod (high)"},
		{25, "codex", "gpt-6-sol", "", "codex |..."},
		{25, "codex", "gpt-6-sol", "minimal", "gpt (mini)"},
		{25, "codex", "gpt-6-sol", "非常に長い推論強度", "gpt (非常)"},
	} {
		row := models.CardRow{Name: "Card", Driver: tc.driver, Model: tc.model, ReasoningEffort: tc.effort}
		out := ansi.Strip(components.RenderCardItem(row, false, tc.width))
		line := strings.Split(out, "\n")[2]
		if !strings.Contains(line, tc.want) {
			t.Errorf("width %d: missing %q in %q", tc.width, tc.want, line)
		}
	}
}

func TestCardMetadataModelFragmentGrowsWithWidth(t *testing.T) {
	row := models.CardRow{Name: "Card", Driver: "codex", Model: "gpt-6-sol", ReasoningEffort: "minimal"}
	for _, tc := range []struct {
		width int
		want  string
	}{
		{31, "gpt (minimal)"},
		{32, "gpt- (minimal)"},
		{33, "gpt-6 (minimal)"},
		{34, "gpt-6- (minimal)"},
		{35, "gpt-6-s (minimal)"},
	} {
		out := ansi.Strip(components.RenderCardItem(row, false, tc.width))
		line := strings.Split(out, "\n")[2]
		if !strings.Contains(line, tc.want) {
			t.Errorf("width %d: missing %q in %q", tc.width, tc.want, line)
		}
	}
}
