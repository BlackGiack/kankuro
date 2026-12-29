package components

import (
	"fmt"
	"slices"
	"strings"
	"unicode"

	bubbletea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"

	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
)

const (
	cursorCenterDivisor = 2
	focusPrefix         = "> "
	ellipsisRow         = "  ..."

	// minIndicatorSlots is the smallest body that can spare two rows for the
	// "..." indicators and still show an item.
	indicatorRows     = 2
	minIndicatorSlots = 1 + indicatorRows
)

// CapabilityItem represents an item in a capability list.
type CapabilityItem interface {
	GetID() string
	GetLabel() string
	GetDescription() string
}

// CapabilityListConfig configures a capability list.
type CapabilityListConfig struct {
	Title      string
	SourceHint string // e.g., "ctrl+e=sources"
	// MaxVisible is how many items an unsized list shows.
	MaxVisible int
	// MaxSizedItems caps the number of items shown after sizing. Zero leaves
	// the count up to the available height.
	MaxSizedItems int
	// ReserveTopIndicatorRow aligns items across sized lists even when some
	// lists fit entirely in their panes.
	ReserveTopIndicatorRow bool
}

// CapabilityList is a selectable list of capabilities.
type CapabilityList struct {
	component.Base

	title                  string
	sourceHint             string
	maxVisible             int
	maxSizedItems          int
	reserveTopIndicatorRow bool

	items          []CapabilityItem
	renderedLabels map[string]string
	renderedWidth  int
	cursor         int
	selected       map[string]bool
	selectedOrder  []string
	SearchQuery    string
	focused        bool
	selectedOnly   bool
}

// NewCapabilityList creates a new capability list.
func NewCapabilityList(config CapabilityListConfig) *CapabilityList {
	return &CapabilityList{
		title:                  config.Title,
		sourceHint:             config.SourceHint,
		maxVisible:             max(1, config.MaxVisible),
		maxSizedItems:          config.MaxSizedItems,
		reserveTopIndicatorRow: config.ReserveTopIndicatorRow,
		selected:               make(map[string]bool),
	}
}

func (c *CapabilityList) Items() []CapabilityItem { return c.items }

// HeightRange returns the minimum usable and preferred height for the full
// inventory, with room for an empty state or overflow indicators as needed.
func (c *CapabilityList) HeightRange() (int, int) {
	items := max(1, len(c.items))
	preferred := 1 + items
	if c.maxSizedItems > 0 && items > c.maxSizedItems {
		preferred = 1 + c.maxSizedItems + indicatorRows
	} else if c.reserveTopIndicatorRow {
		preferred++
	}
	return min(preferred, 1+minIndicatorSlots), preferred
}

// SetItems updates the list items.
func (c *CapabilityList) SetItems(items []CapabilityItem) {
	c.items = items
	c.renderedLabels = nil
	c.normalizeCursor()
}

// IsSelected reports whether id is currently selected.
func (c *CapabilityList) IsSelected(id string) bool {
	return c.selected[id]
}

// Select marks id as selected.
func (c *CapabilityList) Select(id string) {
	if !c.selected[id] {
		c.selected[id] = true
		c.selectedOrder = append(c.selectedOrder, id)
	}
	c.normalizeCursor()
}

// Deselect clears id's selection.
func (c *CapabilityList) Deselect(id string) {
	delete(c.selected, id)
	for i, selected := range c.selectedOrder {
		if selected == id {
			c.selectedOrder = append(c.selectedOrder[:i], c.selectedOrder[i+1:]...)
			break
		}
	}
	c.normalizeCursor()
}

// Toggle flips id's selection state.
func (c *CapabilityList) Toggle(id string) {
	if c.selected[id] {
		c.Deselect(id)
	} else {
		c.Select(id)
	}
}

// SetSelected sets the selected IDs.
func (c *CapabilityList) SetSelected(ids []string) {
	c.selected = make(map[string]bool)
	c.selectedOrder = nil
	for _, id := range ids {
		if !c.selected[id] {
			c.selected[id] = true
			c.selectedOrder = append(c.selectedOrder, id)
		}
	}
	c.normalizeCursor()
}

// SelectedIDs returns the selected IDs.
func (c *CapabilityList) SelectedIDs() []string {
	ids := make([]string, 0, len(c.selected))
	for _, item := range c.items {
		if c.selected[item.GetID()] {
			ids = append(ids, item.GetID())
		}
	}
	return ids
}

// AllSelectedIDs includes selections whose options are temporarily unavailable.
func (c *CapabilityList) AllSelectedIDs() []string {
	return append([]string(nil), c.selectedOrder...)
}

// SetFocused controls focus state.
func (c *CapabilityList) SetFocused(focused bool) {
	c.focused = focused
}

func (c *CapabilityList) SetSelectedOnly(enabled bool) { c.selectedOnly = enabled; c.normalizeCursor() }
func (c *CapabilityList) SelectedOnly() bool           { return c.selectedOnly }

func (c *CapabilityList) normalizeCursor() {
	filtered := c.FilteredItems()
	if len(filtered) == 0 {
		c.cursor = 0
		return
	}
	if c.cursor < 0 {
		c.cursor = 0
	}
	if c.cursor >= len(filtered) {
		c.cursor = len(filtered) - 1
	}
}

// SetSearchQuery filters the displayed items.
func (c *CapabilityList) SetSearchQuery(query string) {
	c.SearchQuery = query
	c.cursor = 0
}

// Cursor returns the current cursor position.
func (c *CapabilityList) Cursor() int {
	return c.cursor
}

// SetCursor sets the cursor position.
func (c *CapabilityList) SetCursor(pos int) {
	filtered := c.FilteredItems()
	if len(filtered) == 0 {
		c.cursor = 0
		return
	}
	if pos < 0 {
		pos = 0
	}
	if pos >= len(filtered) {
		pos = len(filtered) - 1
	}
	c.cursor = pos
}

// ToggleSelected toggles selection at cursor.
func (c *CapabilityList) ToggleSelected() {
	filtered := c.FilteredItems()
	if c.cursor < 0 || c.cursor >= len(filtered) {
		return
	}

	c.Toggle(filtered[c.cursor].GetID())
	c.normalizeCursor()
}

// SelectedItem returns the item at cursor.
func (c *CapabilityList) SelectedItem() (CapabilityItem, bool) {
	filtered := c.FilteredItems()
	if c.cursor < 0 || c.cursor >= len(filtered) {
		return nil, false
	}
	return filtered[c.cursor], true
}

// Init initializes the component.
func (c *CapabilityList) Init() bubbletea.Cmd {
	return nil
}

// Update handles messages.
func (c *CapabilityList) Update(msg bubbletea.Msg) (component.Model, bubbletea.Cmd) {
	if keyMsg, ok := msg.(bubbletea.KeyPressMsg); ok {
		c.handleKey(keyMsg)
	}
	return c, nil
}

func (c *CapabilityList) handleKey(keyMsg bubbletea.KeyPressMsg) {
	filtered := c.FilteredItems()

	switch keyMsg.Code {
	case bubbletea.KeyUp:
		if c.cursor > 0 {
			c.cursor--
		}
	case bubbletea.KeyDown:
		if c.cursor < len(filtered)-1 {
			c.cursor++
		}
	case bubbletea.KeySpace:
		c.ToggleSelected()
	case bubbletea.KeyBackspace:
		if len(c.SearchQuery) > 0 {
			c.SearchQuery = c.SearchQuery[:len(c.SearchQuery)-1]
			c.cursor = 0
		}
	default:
		if len(keyMsg.Text) > 0 {
			for _, ch := range keyMsg.Text {
				if unicode.IsPrint(ch) && !unicode.IsSpace(ch) {
					c.SearchQuery += string(ch)
					c.cursor = 0
				}
			}
		}
	}
}

// View renders the capability list.
//
// A list that was given a height renders exactly that many lines, with no
// trailing newline, and every element keeps its row whatever the cursor or the
// search does (see viewSized). An unsized list renders what its items need.
func (c *CapabilityList) View() string {
	if c.Height > 0 {
		return c.viewSized()
	}
	return c.viewUnsized()
}

func (c *CapabilityList) renderHeader() string {
	header := c.title
	if c.selectedOnly {
		header += " [selected]"
	}
	if c.SearchQuery != "" {
		const label = " | Search: "
		query := DisplayText(c.SearchQuery)
		if c.Width > 0 {
			query = TruncateTail(query, c.Width-lipgloss.Width(header)-len(label))
		}
		header += label + query
	} else if c.sourceHint != "" {
		header += " (" + c.sourceHint + ")"
	}
	header = c.fit(header, 0)
	return lipgloss.NewStyle().Foreground(styles.Gray).Render(header)
}

func (c *CapabilityList) renderEmpty() string {
	text := c.fit("(no matching items)", len(focusPrefix))
	if c.focused {
		return lipgloss.NewStyle().Foreground(styles.HighlightColor).Bold(true).Render(focusPrefix + text)
	}
	return text
}

func (c *CapabilityList) renderItem(i int, item CapabilityItem) string {
	prefix := "  "
	if c.focused && i == c.cursor {
		prefix = focusPrefix
	}

	mark := " "
	if c.IsSelected(item.GetID()) {
		mark = "x"
	}

	// The prefix and the "[x] " box are fixed; the label gets what is left.
	label := c.renderedLabel(item, c.Width-len(prefix)-len("[x] "))
	line := fmt.Sprintf("%s[%s] %s", prefix, mark, label)

	if c.focused && i == c.cursor {
		line = lipgloss.NewStyle().Foreground(styles.HighlightColor).Render(line)
	}
	return line
}

// renderedLabel compares fitted labels across the full inventory, including
// filtered-out items, so filtering never changes a row's identity.
func (c *CapabilityList) renderedLabel(item CapabilityItem, width int) string {
	if _, ok := item.(interface{ LabelForWidth(int) string }); !ok || c.Width <= 0 {
		return c.fit(item.GetLabel(), len(focusPrefix)+len("[x] "))
	}
	if c.renderedLabels == nil || c.renderedWidth != width {
		c.resolveRenderedLabels(width)
	}
	return c.renderedLabels[item.GetID()]
}

func (c *CapabilityList) resolveRenderedLabels(width int) {
	fit := func(item CapabilityItem, available int) string {
		if r, ok := item.(interface{ LabelForWidth(int) string }); ok {
			return TruncateHead(DisplayText(r.LabelForWidth(available)), available)
		}
		return TruncateHead(DisplayText(item.GetLabel()), available)
	}
	labels := make(map[string]string, len(c.items))
	items := make(map[string]CapabilityItem, len(c.items))
	counts := make(map[string]int, len(c.items))
	occupied := make(map[string]bool, len(c.items))
	ids := make([]string, 0, len(c.items))
	for _, item := range c.items {
		id := item.GetID()
		if _, exists := items[id]; exists {
			continue
		}
		label := fit(item, width)
		ids = append(ids, id)
		items[id] = item
		labels[id] = label
		counts[label]++
		occupied[label] = true
	}
	slices.Sort(ids)
	for index, id := range ids {
		if counts[labels[id]] <= 1 {
			continue
		}
		for n := index + 1; ; n++ {
			marker := fmt.Sprintf(" [%d]", n)
			if lipgloss.Width(marker) >= width {
				break
			}
			candidate := fit(items[id], width-lipgloss.Width(marker)) + marker
			if occupied[candidate] {
				continue
			}
			occupied[candidate] = true
			labels[id] = candidate
			break
		}
	}
	c.renderedWidth, c.renderedLabels = width, labels
}

// viewUnsized is the layout of a list that has no height: the header, a
// "..." row on each cut edge and up to maxVisible items. Components that are
// built before SetSize runs use it.
func (c *CapabilityList) viewUnsized() string {
	var sb strings.Builder
	sb.WriteString(c.renderHeader() + "\n")

	filtered := c.FilteredItems()
	if len(filtered) == 0 {
		sb.WriteString(c.renderEmpty())
		return sb.String()
	}

	start, end := c.calculateWindow(len(filtered), c.maxVisible)
	if start > 0 {
		sb.WriteString(ellipsisRow + "\n")
	}
	for i := start; i < end; i++ {
		sb.WriteString(c.renderItem(i, filtered[i]) + "\n")
	}
	if end < len(filtered) {
		sb.WriteString(ellipsisRow + "\n")
	}
	return sb.String()
}

// viewSized renders exactly c.Height lines in a layout that does not depend on
// the scroll position or on the search:
//
//	row 0   the header
//	rows 1+ the body, Height-1 rows
//
// The unfiltered inventory determines whether to reserve the first and last
// body rows for overflow indicators. Aligned lists also reserve the first
// body row when the full inventory fits. Unused rows stay blank.
func (c *CapabilityList) viewSized() string {
	lines := make([]string, c.Height)
	lines[0] = c.renderHeader()

	slots := c.Height - 1
	if slots <= 0 {
		return lines[0]
	}

	itemRows := slots
	reserveTop := c.reserveTopIndicatorRow && slots > 1
	if reserveTop {
		itemRows--
	}
	if c.maxSizedItems > 0 {
		itemRows = min(itemRows, c.maxSizedItems)
	}
	indicators := len(c.items) > itemRows && slots >= minIndicatorSlots
	if indicators {
		itemRows = min(itemRows, slots-indicatorRows)
	}
	firstItem := 1
	if indicators || reserveTop {
		firstItem++
	}

	filtered := c.FilteredItems()
	if len(filtered) == 0 {
		lines[firstItem] = c.renderEmpty()
		return strings.Join(lines, "\n")
	}

	start, end := c.calculateWindow(len(filtered), itemRows)
	for i := start; i < end; i++ {
		lines[firstItem+i-start] = c.renderItem(i, filtered[i])
	}
	if indicators {
		if start > 0 {
			lines[1] = ellipsisRow
		}
		if end < len(filtered) {
			lines[c.Height-1] = ellipsisRow
		}
	}
	return strings.Join(lines, "\n")
}

// fit makes user text safe for one line of this list and clips it to the
// list's width minus the fixed text already on that line. An unsized list
// (width 0) does not clip.
func (c *CapabilityList) fit(s string, fixed int) string {
	s = DisplayText(s)
	if c.Width <= 0 {
		return s
	}
	return TruncateHead(s, c.Width-fixed)
}

// FilteredItems returns items matching the search query.
func (c *CapabilityList) FilteredItems() []CapabilityItem {
	if c.SearchQuery == "" && !c.selectedOnly {
		return c.items
	}

	q := strings.ToLower(c.SearchQuery)
	var filtered []CapabilityItem
	for _, item := range c.items {
		if c.selectedOnly && !c.IsSelected(item.GetID()) {
			continue
		}
		if q == "" || strings.Contains(strings.ToLower(item.GetLabel()), q) ||
			strings.Contains(strings.ToLower(item.GetDescription()), q) {
			filtered = append(filtered, item)
		}
	}
	return filtered
}

// calculateWindow returns the window of rows items that keeps the cursor
// roughly centred, as indexes into the filtered items.
func (c *CapabilityList) calculateWindow(total, rows int) (int, int) {
	rows = max(rows, 1)
	half := rows / cursorCenterDivisor // Divide by 2 to center the cursor
	start := max(c.cursor-half, 0)

	end := start + rows
	if end > total {
		end = total
		start = max(end-rows, 0)
	}

	return start, end
}
