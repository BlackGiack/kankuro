package components

import (
	"strings"

	"charm.land/lipgloss/v2"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
	"github.com/charmbracelet/x/ansi"
)

const (
	centerMinBodyRows  = 2
	centerPuppetGap    = 3
	centerMinTextWidth = 24
)

var (
	centerSessionTitle = lipgloss.NewStyle().Bold(true).Foreground(styles.PrimaryColor) //nolint:gochecknoglobals // UI style definition.
	centerSessionField = lipgloss.NewStyle().Foreground(styles.Gray)                    //nolint:gochecknoglobals // UI style definition.
	centerStatusStyle  = lipgloss.NewStyle().Foreground(styles.White).Padding(0, 1)     //nolint:gochecknoglobals // UI style definition.
)

func (p *SessionCenter) headerRows() []string {
	maxHeight := p.Height - min(p.Height, centerMinBodyRows+1)
	if p.session.ID == "" || maxHeight <= 0 {
		return nil
	}

	artWidthLimit := min(PreferredArtworkWidth, max(0, p.Width-centerPuppetGap-centerMinTextWidth))
	artHeightLimit := min(PreferredArtworkHeight, max(0, maxHeight-1))
	var art string
	if !p.session.PuppetRaster.Valid() {
		text := renderTextArtwork(p.session.PuppetName, p.session.PuppetBuiltin, p.session.PuppetLines)
		if lipgloss.Width(text) <= artWidthLimit && lipgloss.Height(text) <= artHeightLimit {
			art = text
		}
	} else {
		art = RenderArtwork(p.session.PuppetName, p.session.PuppetBuiltin, p.session.PuppetLines,
			p.session.PuppetRaster, artWidthLimit, artHeightLimit)
	}

	artWidth := lipgloss.Width(art)
	showArt := artWidth > 0 && p.Width >= artWidth+centerPuppetGap+centerMinTextWidth

	fields := sessionHeaderFields(p.session, p.Width)
	// Reserve the divider whenever at least one header row is available.
	if maxHeight == 1 {
		return []string{centerSessionField.Render(strings.Repeat(lipgloss.NormalBorder().Top, p.Width))}
	}
	if len(fields)+1 > maxHeight {
		fields = fields[:maxHeight-1]
		showArt = false
	}
	if showArt {
		textWidth := p.Width - artWidth - centerPuppetGap
		fields = sessionHeaderFields(p.session, textWidth)
		if len(fields)+1 < maxHeight {
			fields = append(fields, "")
		}
		text := lipgloss.NewStyle().Width(textWidth).Render(strings.Join(fields, "\n"))
		top := lipgloss.JoinHorizontal(lipgloss.Top, text, strings.Repeat(" ", centerPuppetGap), art)
		fields = strings.Split(top, "\n")
	} else if len(fields)+1 < maxHeight {
		fields = append(fields, "")
	}
	return append(fields, centerSessionField.Render(strings.Repeat(lipgloss.NormalBorder().Top, p.Width)))
}

func sessionHeaderFields(row models.SessionRow, width int) []string {
	name := row.Name
	if name == "" {
		name = row.ID
	}
	started := "N/A"
	if !row.StartedAt.IsZero() {
		started = row.StartedAt.Format("15:04:05")
	}
	lines := []string{
		centerSessionTitle.Render(TruncateHead(DisplayText(name), width)),
		ClampToSize(sessionStatusBadge(row.Status), width, 1),
		sessionHeaderField("ID: ", row.ID, width, false),
		sessionHeaderField("WS: ", row.WorkingDir, width, true),
		sessionHeaderField("Started: ", started, width, false),
	}
	if row.CardName != "" {
		lines = append(lines, sessionHeaderField("Card: ", row.CardName, width, false))
	}
	return lines
}

func sessionHeaderField(label, value string, width int, keepTail bool) string {
	valueWidth := max(0, width-ansi.StringWidth(label))
	value = DisplayText(value)
	if keepTail {
		value = TruncateTail(value, valueWidth)
	} else {
		value = TruncateHead(value, valueWidth)
	}
	return centerSessionField.Render(TruncateHead(label+value, width))
}

func sessionStatusBadge(status string) string {
	switch status {
	case "running":
		return centerStatusStyle.Background(styles.HighlightColor).Render("Running")
	case waitingStatus:
		return centerStatusStyle.Background(styles.HotPink).Render("Waiting")
	case "terminated":
		return centerStatusStyle.Background(styles.Gray).Render("Terminated")
	default:
		return centerStatusStyle.Background(styles.Gray).Render("Unknown")
	}
}
