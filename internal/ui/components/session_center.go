package components

import (
	"fmt"
	"strconv"
	"strings"
	"unicode"

	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
	"github.com/charmbracelet/x/ansi"
)

type SessionCenter struct {
	component.Base

	session models.SessionRow
	data    models.SessionCenterData
}

func NewSessionCenter() *SessionCenter                               { return &SessionCenter{} }
func (p *SessionCenter) Init() tea.Cmd                               { return nil }
func (p *SessionCenter) Update(_ tea.Msg) (component.Model, tea.Cmd) { return p, nil }
func (p *SessionCenter) SessionID() string                           { return p.session.ID }
func (p *SessionCenter) SetSession(row *models.SessionRow) {
	previousID := p.session.ID
	p.session = models.SessionRow{}
	if row != nil {
		p.session = models.CloneSessionRow(*row)
	}
	if p.session.ID != previousID {
		p.data = models.SessionCenterData{SessionID: p.session.ID, Loading: p.session.ID != ""}
	}
}
func (p *SessionCenter) Clear() { p.SetSession(nil) }
func (p *SessionCenter) SetData(data models.SessionCenterData) {
	if data.SessionID == p.session.ID {
		p.data = models.CloneSessionCenterData(data)
	}
}
func (p *SessionCenter) ReportLimit() int {
	if p.Width <= 0 || p.Height <= 0 {
		return 0
	}
	return max(1, p.Height-len(p.headerRows())-centerMinBodyRows-len(p.data.Warnings))
}
func centerSafeText(text string) string {
	text = ansi.Strip(text)
	return strings.Map(func(r rune) rune {
		if r == '\n' {
			return r
		}
		if r == '\t' || r == '\r' {
			return ' '
		}
		if unicode.IsControl(r) {
			return -1
		}
		return r
	}, text)
}

// centerSafePath keeps each filesystem name within its own rendered row.
func centerSafePath(text string) string {
	text = ansi.Strip(text)
	return strings.Map(func(r rune) rune {
		if unicode.IsControl(r) || unicode.IsSpace(r) {
			return ' '
		}
		return r
	}, text)
}

func (p *SessionCenter) View() string {
	if p.Width <= 0 || p.Height <= 0 {
		return ""
	}
	if p.session.ID == "" {
		return ClampToSize(ansi.Hardwrap("Select a session", p.Width, true), p.Width, p.Height)
	}
	header := p.headerRows()
	body := p.bodyRows(p.Height - len(header))
	return ClampToSize(strings.Join(append(header, body...), "\n"), p.Width, p.Height)
}

//nolint:gocognit // Rendering preserves bounded, warning-aware panel layout.
func (p *SessionCenter) bodyRows(height int) []string {
	const fullReportRows = 3
	if height <= 0 {
		return nil
	}
	var lines []string
	add := func(s string) {
		if len(lines) >= height {
			return
		}
		wrapped := ansi.Hardwrap(centerSafeText(s), p.Width, true)
		lines = append(lines, strings.Split(wrapped, "\n")...)
	}
	if p.data.Stale {
		add("[stale]")
	}
	for _, warning := range p.data.Warnings {
		add("Warning: " + centerSafePath(warning))
	}
	lines = p.reserveBodyRows(lines, height)
	switch {
	case len(p.data.Reports) > 0:
		for index, report := range p.data.Reports {
			remaining := height - len(lines)
			author := reportAuthor(report)
			suffixWidth := ansi.StringWidth(" [" + DisplayText(report.Kind) + "] · " + report.CreatedAt.Local().Format("15:04"))
			if remaining >= 2 && ansi.StringWidth(author)+suffixWidth > p.Width {
				kindOnMetadata := remaining >= fullReportRows && centerReportMetadataFits(report, p.Width)
				header, hasKind := centerSplitReportHeader(author, report, p.Width, !kindOnMetadata)
				lines = append(lines, header)
				if remaining >= fullReportRows {
					lines = append(lines, centerSplitReportMetadata(report, p.Width))
					add(report.Text)
				} else {
					lines = append(lines, centerReportPreview("", report, p.Width, !hasKind))
				}
				continue
			}
			if remaining < centerMinBodyRows {
				if index == 0 && remaining == 1 {
					lines = append(lines, centerReportPreview(author, report, p.Width, false))
				}
				break
			}
			lines = append(lines, styles.ReportHeaderStyle.Render(centerReportHeader(author, report, p.Width)))
			add(report.Text)
		}
		if p.data.Omitted > 0 && len(lines) < height {
			add(fmt.Sprintf("… %d older reports omitted", p.data.Omitted))
		}
	case p.data.Workspace != nil:
		p.renderWorkspace(p.data.Workspace, add)
	case p.data.Loading:
		add("Loading…")
	default:
		add("No workspace information")
	}
	return lines
}

func (p *SessionCenter) reserveBodyRows(lines []string, height int) []string {
	// Retain the stale marker and a warning while reserving report rows.
	if len(p.data.Reports) == 0 {
		const workspaceMinimumRows = 2
		if p.data.Workspace != nil && len(lines) > max(0, height-workspaceMinimumRows) {
			lines = lines[:max(0, height-workspaceMinimumRows)]
		}
		return lines
	}
	{
		visibleWarnings := 0
		if p.data.Stale {
			visibleWarnings++
		}
		if len(p.data.Warnings) > 0 {
			visibleWarnings++
		}
		reserved := 1
		report := p.data.Reports[0]
		author := reportAuthor(report)
		preview := ansi.Strip(centerReportPreview(author, report, p.Width, false))
		metadata := author + " " + report.CreatedAt.Local().Format("15:04")
		body := strings.TrimSpace(strings.TrimPrefix(preview, metadata))
		if author == "" || !strings.HasPrefix(preview, metadata) ||
			(strings.TrimSpace(DisplayText(report.Text)) != "" && body == "") {
			reserved = min(centerMinBodyRows, height-min(visibleWarnings, height-1))
		}
		lines = lines[:min(len(lines), height-reserved)]
	}
	return lines
}

func centerSplitReportHeader(author string, report contracts.SessionReport, width int, includeKind bool) (string, bool) {
	hasKind := false
	if includeKind {
		withKind := author + " [" + DisplayText(report.Kind) + "]"
		if ansi.StringWidth(withKind) <= width {
			author = withKind
			hasKind = true
		}
	}
	return styles.ReportHeaderStyle.Render(TruncateHead(author, width)), hasKind
}

func centerSplitReportMetadata(report contracts.SessionReport, width int) string {
	stamp := report.CreatedAt.Local().Format("15:04")
	metadata := stamp + " [" + DisplayText(report.Kind) + "]"
	if ansi.StringWidth(metadata) > width {
		metadata = stamp
	}
	return styles.ReportHeaderStyle.Render(TruncateHead(metadata, width))
}

func centerReportMetadataFits(report contracts.SessionReport, width int) bool {
	return ansi.StringWidth(report.CreatedAt.Local().Format("15:04")+" ["+DisplayText(report.Kind)+"]") <= width
}

func centerReportPreview(author string, report contracts.SessionReport, width int, includeKind bool) string {
	const minimumBodyWidth, preferredBodyWidth, separatorWidth = 4, 7, 2
	stamp := report.CreatedAt.Local().Format("15:04")
	preview := DisplayText(report.Text)
	metadata := stamp
	available := width - ansi.StringWidth(stamp) - separatorWidth - min(preferredBodyWidth, ansi.StringWidth(preview))
	if ansi.StringWidth(author) <= width-ansi.StringWidth(stamp)-separatorWidth-min(1, ansi.StringWidth(preview)) {
		available = ansi.StringWidth(author)
	}
	if author != "" && available >= min(minimumBodyWidth, ansi.StringWidth(author)) {
		metadata = TruncateHead(author, available) + " " + stamp
	}
	if includeKind {
		withKind := metadata + " [" + DisplayText(report.Kind) + "]"
		if ansi.StringWidth(withKind)+1+ansi.StringWidth(preview) <= width {
			metadata = withKind
		}
	}
	metadata = TruncateHead(metadata, width)
	bodyWidth := width - ansi.StringWidth(metadata) - 1
	body := TruncateHead(preview, bodyWidth)
	if ansi.StringWidth(preview) > bodyWidth && strings.HasSuffix(body, "...") &&
		strings.TrimSpace(strings.TrimSuffix(body, "...")) == "" {
		body = ansi.Truncate(preview, max(0, bodyWidth), "")
		for ansi.StringWidth(body) > bodyWidth && bodyWidth > 0 {
			bodyWidth--
			body = ansi.Truncate(preview, bodyWidth, "")
		}
	}
	line := styles.ReportHeaderStyle.Render(metadata)
	if body != "" {
		line += " " + body
	}
	return line
}

func reportAuthor(report contracts.SessionReport) string {
	if name := strings.TrimSpace(DisplayText(report.AuthorCardName)); name != "" {
		return name
	}
	if id := strings.TrimSpace(DisplayText(report.AuthorCardID)); id != "" {
		return id
	}
	return "Unknown agent"
}

func centerReportHeader(author string, report contracts.SessionReport, width int) string {
	at := report.CreatedAt.Local()
	suffix := " [" + DisplayText(report.Kind) + "] · " + at.Format("2006-01-02 15:04")
	if ansi.StringWidth(author+suffix) > width {
		suffix = " [" + DisplayText(report.Kind) + "] · " + at.Format("15:04")
	}
	if ansi.StringWidth(suffix) >= width {
		return TruncateHead(strings.TrimSpace(suffix), width)
	}
	return TruncateHead(author, width-ansi.StringWidth(suffix)) + suffix
}

//nolint:gocognit,nestif // Workspace rows preserve detailed metadata at small widths.
func (p *SessionCenter) renderWorkspace(w *contracts.SessionWorkspaceResult, add func(string)) {
	if w.Kind == contracts.WorkspaceGit {
		add(TruncateHead("Git: "+centerSafePath(w.RepositoryRoot), p.Width))
		if w.Truncated {
			add("… Git status truncated")
		}
		if len(w.GitEntries) == 0 {
			add("No tracked changes")
		}
		for _, e := range w.GitEntries {
			s := fmt.Sprintf("%c%c %s", e.IndexStatus, e.WorktreeStatus, centerSafePath(e.Path))
			if e.OriginalPath != "" {
				s += " ← " + centerSafePath(e.OriginalPath)
			}
			add(s)
		}
	} else {
		add(TruncateHead("Directory: "+centerSafePath(w.WorkingDir), p.Width))
		if w.Truncated {
			add("… directory sample truncated")
		}
		for _, e := range w.Entries {
			owner, group, links := "-", "-", "-"
			if e.Owner != nil {
				owner = strconv.FormatUint(uint64(*e.Owner), 10)
			}
			if e.Group != nil {
				group = strconv.FormatUint(uint64(*e.Group), 10)
			}
			if e.LinkCount != nil {
				links = strconv.FormatUint(*e.LinkCount, 10)
			}
			s := fmt.Sprintf(
				"%s  %s %s %s %s %d %s",
				centerSafePath(e.Name),
				centerMode(e.Mode),
				links,
				owner,
				group,
				e.Size,
				e.ModifiedAt.Local().Format("2006-01-02 15:04"),
			)
			if e.SymlinkTarget != nil {
				s += " -> " + centerSafePath(*e.SymlinkTarget)
			}
			add(s)
		}
	}
}

// centerMode formats the stable mode bits supplied by the workspace contract.
func centerMode(mode uint32) string {
	const (
		directory            = uint32(1 << 31)
		symlink              = uint32(1 << 27)
		device               = uint32(1 << 26)
		namedPipe            = uint32(1 << 25)
		socket               = uint32(1 << 24)
		setUID               = uint32(1 << 23)
		setGID               = uint32(1 << 22)
		charDevice           = uint32(1 << 21)
		sticky               = uint32(1 << 20)
		highestPermissionBit = 8
	)
	kind := byte('-')
	switch {
	case mode&directory != 0:
		kind = 'd'
	case mode&symlink != 0:
		kind = 'l'
	case mode&namedPipe != 0:
		kind = 'p'
	case mode&socket != 0:
		kind = 's'
	case mode&charDevice != 0:
		kind = 'c'
	case mode&device != 0:
		kind = 'b'
	}
	bits := []byte("---------")
	for i := range 9 {
		if mode&(1<<(highestPermissionBit-i)) != 0 {
			bits[i] = "rwx"[i%3]
		}
	}
	for _, item := range []struct {
		mask         uint32
		index        int
		lower, upper byte
	}{{setUID, 2, 's', 'S'}, {setGID, 5, 's', 'S'}, {sticky, 8, 't', 'T'}} {
		if mode&item.mask != 0 {
			if bits[item.index] == 'x' {
				bits[item.index] = item.lower
			} else {
				bits[item.index] = item.upper
			}
		}
	}
	return string(kind) + string(bits)
}
