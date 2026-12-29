package components

import (
	"fmt"
	"image/color"
	"io"
	"strings"

	"charm.land/bubbles/v2/list"
	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
)

const (
	CardDelegateHeight   = FaceBoxHeight + cardBorderCells
	CardListMinWidth     = 46
	CardListMinHeight    = 10
	FaceBoxWidth         = 11
	FaceBoxHeight        = 5
	cardListItemGutter   = 2
	PillTextLimit        = 10
	minimumCardTextWidth = 11
	cardBorderCells      = 2
	cardArtworkDivider   = 1
	expandedCardsPerPage = 3
)

type CardListItem struct{ Card models.CardRow }

func (c CardListItem) FilterValue() string { return c.Card.FilterKey }

type CardListCallbacks struct {
	OnSelect func(string) tea.Cmd
	OnEdit   func(string) tea.Cmd
	OnDelete func(string)
}

type CardList struct {
	component.Base

	list        list.Model
	cards       []models.CardRow
	searchQuery string
	callbacks   CardListCallbacks
	delegate    cardDelegate
}

func NewCardList(callbacks CardListCallbacks) *CardList {
	delegate := newCardDelegate()
	l := list.New([]list.Item{}, delegate, 0, 0)
	l.SetShowTitle(false)
	l.SetShowStatusBar(false)
	l.SetShowHelp(false)
	l.SetShowPagination(false)
	l.SetFilteringEnabled(false)
	return &CardList{list: l, callbacks: callbacks, delegate: delegate}
}

// SetRows publishes complete display rows and preserves the selected identity.
func (c *CardList) SetRows(cards []models.CardRow) {
	selectedID := ""
	if selected, ok := c.Selected(); ok {
		selectedID = selected.ID
	}
	c.cards = models.CloneCardRows(cards)
	c.refreshItems()
	if selectedID != "" {
		for index, row := range c.list.Items() {
			if item, ok := row.(CardListItem); ok && item.Card.ID == selectedID {
				c.list.Select(index)
				return
			}
		}
	}
}

func (c *CardList) SetSearchQuery(query string) { c.searchQuery = query; c.refreshItems() }
func (c *CardList) Selected() (models.CardRow, bool) {
	item := c.list.SelectedItem()
	if item == nil {
		return models.CardRow{}, false
	}
	row, ok := item.(CardListItem)
	if !ok {
		return models.CardRow{}, false
	}
	return models.CloneCardRow(row.Card), true
}
func (c *CardList) Init() tea.Cmd { return nil }
func (c *CardList) Update(msg tea.Msg) (component.Model, tea.Cmd) {
	var cmd tea.Cmd
	c.list, cmd = c.list.Update(msg)
	if keyMsg, ok := msg.(tea.KeyPressMsg); ok {
		return c, tea.Batch(cmd, c.handleKey(keyMsg))
	}
	return c, cmd
}
func (c *CardList) handleKey(keyMsg tea.KeyPressMsg) tea.Cmd {
	card, ok := c.Selected()
	if !ok {
		return nil
	}
	switch keyMsg.Code {
	case tea.KeyEnter:
		if c.callbacks.OnSelect != nil {
			return c.callbacks.OnSelect(card.ID)
		}
	case tea.KeyDelete, tea.KeyBackspace:
		if c.callbacks.OnDelete != nil {
			c.callbacks.OnDelete(card.ID)
		}
	default:
		if keyMsg.Text == "e" && c.callbacks.OnEdit != nil {
			return c.callbacks.OnEdit(card.ID)
		}
	}
	return nil
}
func (c *CardList) View() string { return c.list.View() }
func (c *CardList) SetSize(width, height int) {
	c.Base.SetSize(width, height)
	selected := c.list.Index()
	c.delegate = cardGeometry(width, height)
	c.list.SetDelegate(c.delegate)
	c.list.SetSize(width, height)
	c.list.Select(selected)
}
func (c *CardList) Cards() []models.CardRow         { return models.CloneCardRows(c.cards) }
func (c *CardList) FilteredCards() []models.CardRow { return models.CloneCardRows(c.filterCards()) }
func (c *CardList) Pages() (int, int)               { return c.list.Paginator.Page + 1, c.list.Paginator.TotalPages }
func (c *CardList) Select(index int)                { c.list.Select(index) }
func (c *CardList) refreshItems() {
	filtered := c.filterCards()
	items := make([]list.Item, 0, len(filtered))
	for _, card := range filtered {
		items = append(items, CardListItem{Card: card})
	}
	c.list.SetItems(items)
	if len(items) == 0 {
		c.list.Select(0)
	} else if c.list.Index() >= len(items) {
		c.list.Select(len(items) - 1)
	}
}
func (c *CardList) filterCards() []models.CardRow {
	return Filter(c.cards, c.searchQuery, func(card models.CardRow) string { return card.FilterKey })
}

type cardDelegate struct{ height, artWidth, artHeight int }

func newCardDelegate() cardDelegate {
	return cardDelegate{height: CardDelegateHeight, artWidth: FaceBoxWidth - 1, artHeight: FaceBoxHeight}
}
func cardGeometry(width, height int) cardDelegate {
	d := newCardDelegate()
	if height >= expandedCardsPerPage*(PreferredArtworkHeight+cardBorderCells) &&
		width-cardListItemGutter-2*cardBorderCells >= minimumCardTextWidth+PreferredArtworkWidth+cardArtworkDivider {
		d.height, d.artWidth, d.artHeight = PreferredArtworkHeight+cardBorderCells, PreferredArtworkWidth, PreferredArtworkHeight
	}
	return d
}
func (d cardDelegate) Height() int                             { return d.height }
func (d cardDelegate) Spacing() int                            { return 0 }
func (d cardDelegate) Update(_ tea.Msg, _ *list.Model) tea.Cmd { return nil }
func (d cardDelegate) Render(w io.Writer, m list.Model, index int, item list.Item) {
	cardItem, ok := item.(CardListItem)
	if !ok {
		return
	}
	content := renderCardItem(cardItem.Card, index == m.Index(), m.Width(), d)
	fmt.Fprint(w, lipgloss.NewStyle().PaddingLeft(cardListItemGutter).Render(content))
}

func RenderCardItem(card models.CardRow, selected bool, listWidth int) string {
	return renderCardItem(card, selected, listWidth, newCardDelegate())
}

func renderCardItem(card models.CardRow, selected bool, listWidth int, geometry cardDelegate) string {
	const bordersPadding = 2
	cardItemWidth := max(0, listWidth-cardListItemGutter-bordersPadding)
	artWidth := min(geometry.artWidth, max(0, cardItemWidth-minimumCardTextWidth-cardBorderCells-cardArtworkDivider))
	if (card.PuppetBuiltin || card.PuppetName == "") && !card.PuppetRaster.Valid() {
		art := RenderPuppetArtwork(card.PuppetName, true, nil)
		if lipgloss.Width(art) > artWidth || lipgloss.Height(art) > geometry.artHeight {
			artWidth = 0
		}
	}
	faceWidth := 0
	if artWidth > 0 {
		faceWidth = artWidth + 1
	}
	infoBoxWidth := max(0, cardItemWidth-faceWidth-bordersPadding)
	infoBoxHeight := geometry.height - cardBorderCells
	truncateLen := max(0, infoBoxWidth-1)
	faceBg := styles.DeepCharcoal
	if selected {
		faceBg = styles.PrimaryColor
	}
	var puppetStr string
	if card.PuppetRaster.Valid() {
		puppetStr = RenderRasterOn(card.PuppetRaster, artWidth, geometry.artHeight, faceBg)
	} else {
		puppetStr = ClipBlock(
			RenderArtwork(card.PuppetName, card.PuppetBuiltin, card.PuppetLines, card.PuppetRaster, artWidth, geometry.artHeight),
			artWidth,
			geometry.artHeight,
		)
	}
	driverLine := cardMetadata(card.Driver, card.Model, card.ReasoningEffort, truncateLen)
	titleStyle := lipgloss.NewStyle().Bold(true)
	descStyle := lipgloss.NewStyle().Foreground(styles.Gray)
	if selected {
		titleStyle = titleStyle.Foreground(styles.HighlightColor)
	}
	infoLines := []string{
		titleStyle.Render(truncate(DisplayText(card.Name), truncateLen)),
		descStyle.Render(driverLine),
		"",
	}
	infoLines = append(infoLines, renderPillRows(card.SkillNames, card.PersonaNames, infoBoxWidth, infoBoxHeight-len(infoLines))...)
	infoBox := lipgloss.NewStyle().Width(infoBoxWidth).MaxWidth(infoBoxWidth).
		Height(infoBoxHeight).Render(strings.Join(infoLines, "\n"))
	faceBox := lipgloss.NewStyle().Border(lipgloss.NormalBorder(), false, false, false, true).BorderForeground(styles.PrimaryColor).
		Background(styles.DeepCharcoal).Align(lipgloss.Center, lipgloss.Center).Width(faceWidth).MaxWidth(faceWidth).
		Height(geometry.artHeight).Background(faceBg).Foreground(styles.White).Render(puppetStr)
	content := infoBox
	if faceWidth > 0 {
		content = lipgloss.JoinHorizontal(lipgloss.Top, infoBox, faceBox)
	}
	borderColor := styles.Gray
	if selected {
		borderColor = styles.PrimaryColor
	}
	return lipgloss.NewStyle().Border(lipgloss.RoundedBorder()).BorderForeground(borderColor).Width(cardItemWidth).Render(content)
}

// cardMetadata reserves room for effort and prioritizes the model over the driver.
func cardMetadata(driver, model, effort string, width int) string {
	const (
		metadataFragmentWidth         = 3
		metadataFragmentCount         = 2
		metadataEffortDecorationWidth = 3
		metadataParenthesesWidth      = 2
		metadataDriverSeparatorWidth  = 3
	)
	prefix := DisplayText(fmt.Sprintf("%s | %s", driver, model))
	effort = strings.TrimSpace(DisplayText(effort))
	if effort == "" {
		return truncate(prefix, width)
	}
	prefix = strings.TrimRight(prefix, " ")
	model = DisplayText(model)
	suffix := "(" + effort + ")"
	// Keep fragments of both values when the full effort leaves too little
	// room to identify the model. Omit ellipses so short slots carry text.
	if model != "" && width >= 5 && width-ansi.StringWidth(suffix)-1 < min(metadataFragmentWidth, ansi.StringWidth(model)) {
		modelWidth := min(metadataFragmentWidth, (width-metadataEffortDecorationWidth)/metadataFragmentCount, ansi.StringWidth(model))
		modelPart := ansi.Truncate(model, modelWidth, "")
		effortWidth := width - ansi.StringWidth(modelPart) - metadataEffortDecorationWidth
		return modelPart + " (" + ansi.Truncate(effort, effortWidth, "") + ")"
	}
	if ansi.StringWidth(suffix) >= width {
		if width < metadataParenthesesWidth {
			return truncate(suffix, width)
		}
		return "(" + truncate(effort, width-metadataParenthesesWidth) + ")"
	}
	available := width - ansi.StringWidth(suffix) - 1
	if model != "" && ansi.StringWidth(prefix) > available {
		if modelWidth := ansi.StringWidth(model); available > modelWidth+3 {
			driverWidth := available - modelWidth - metadataDriverSeparatorWidth
			prefix = truncate(DisplayText(driver), driverWidth) + " | " + model
		} else {
			prefix = ansi.Truncate(model, available, "")
		}
	} else {
		prefix = truncate(prefix, available)
	}
	return prefix + " " + suffix
}

type pillRow struct {
	pills []string
	width int
}

// renderPillRows lays out whole pills by terminal width, including their
// padding and margins. Letting lipgloss wrap a row can split a pill or push
// its trailing whitespace across the card border.
func renderPillRows(skillNames, personaNames []string, width, maxRows int) []string {
	if width <= 0 || maxRows <= 0 {
		return nil
	}
	total := len(skillNames) + len(personaNames)
	if total == 0 {
		return []string{lipgloss.NewStyle().Foreground(styles.Gray).Render(TruncateHead("(no capabilities)", width))}
	}

	rows := []pillRow{{}}
	skillStyle := pillStyle(styles.HighlightColor, styles.White)
	personaStyle := pillStyle(styles.SecondaryColor, styles.White)
	labelWidth := min(PillTextLimit, width-skillStyle.GetHorizontalFrameSize())
	shown := 0
	for i := 0; i < total && labelWidth > 0; i++ {
		var name string
		style := skillStyle
		if i < len(skillNames) {
			name = skillNames[i]
		} else {
			name = personaNames[i-len(skillNames)]
			style = personaStyle
		}
		label := TruncateHead(DisplayText(name), labelWidth)
		if label == "" {
			continue
		}
		pill := style.Render(label)
		pillWidth := lipgloss.Width(pill)
		row := &rows[len(rows)-1]
		if row.width+pillWidth > width {
			if len(rows) == maxRows {
				break
			}
			rows = append(rows, pillRow{})
			row = &rows[len(rows)-1]
		}
		row.pills = append(row.pills, pill)
		row.width += pillWidth
		shown++
	}

	rows = addPillOverflow(rows, width, maxRows, total-shown)
	lines := make([]string, 0, len(rows))
	for _, row := range rows {
		if len(row.pills) > 0 {
			lines = append(lines, strings.Join(row.pills, ""))
		}
	}
	return lines
}

func addPillOverflow(rows []pillRow, width, maxRows, hidden int) []pillRow {
	// Removing a label can add a digit to the summary, so measure it after
	// each removal.
	for ; hidden > 0; hidden++ {
		summary := overflowPill(hidden)
		if lipgloss.Width(summary) > width {
			summary = fmt.Sprintf("+%d", hidden)
		}
		summaryWidth := lipgloss.Width(summary)
		if summaryWidth > width {
			break
		}
		row := &rows[len(rows)-1]
		if row.width+summaryWidth <= width {
			row.pills = append(row.pills, summary)
			break
		}
		if len(rows) < maxRows {
			rows = append(rows, pillRow{pills: []string{summary}})
			break
		}
		last := len(row.pills) - 1
		row.width -= lipgloss.Width(row.pills[last])
		row.pills = row.pills[:last]
	}
	return rows
}

// ClipBlock truncates a multi-line block to at most width display columns
// and height lines, without wrapping anything onto a new line.
func ClipBlock(block string, width, height int) string {
	if width <= 0 || height <= 0 {
		return ""
	}
	lines := strings.Split(block, "\n")
	if len(lines) > height {
		lines = lines[:height]
	}
	for i, l := range lines {
		lines[i] = ansi.Truncate(l, width, "")
	}
	return strings.Join(lines, "\n")
}

// overflowPill summarises capabilities that did not fit on the card row.
func overflowPill(hidden int) string {
	return pillStyle(styles.Gray, styles.White).Render(fmt.Sprintf("+%d", hidden))
}

func pillStyle(bg, fg color.Color) lipgloss.Style {
	return lipgloss.NewStyle().
		Foreground(fg).
		Background(bg).
		Padding(0, 1).
		MarginRight(1)
}

func truncate(s string, w int) string {
	return TruncateHead(s, w)
}
