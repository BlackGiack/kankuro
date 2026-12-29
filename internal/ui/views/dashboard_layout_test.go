package views_test

import (
	"errors"
	"fmt"
	"image/color"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"
	"github.com/charmbracelet/x/ansi"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/session"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
	"github.com/BlackGiack/kankuro/internal/ui/uitest"
	"github.com/BlackGiack/kankuro/internal/ui/views"
)

// The dashboard fills the terminal with a two-row header, three bordered panes
// and a one-row footer. Pane borders keep their columns across content and focus
// changes; unsupported sizes must not produce negative dimensions.

const (
	// dashboardChrome is the rows around the panes: header (1) + its blank
	// margin row (1) + footer (1). With the panes' own h+1 rows that makes the
	// full render h+4 = terminal rows, (h + views.CoordinatorRows).
	dashboardChrome = 3
)

var (
	viewsBuiltinOnce sync.Once       //nolint:gochecknoglobals // test cache: building the repo writes files
	viewsBuiltin     []config.Puppet //nolint:gochecknoglobals // test cache, see viewsBuiltinOnce
)

func builtinPuppetsForViews(t testing.TB) []config.Puppet {
	t.Helper()
	viewsBuiltinOnce.Do(func() {
		repo, err := config.NewFileRepository(t.TempDir())
		if err != nil {
			t.Fatalf("new repo: %v", err)
		}
		viewsBuiltin, err = repo.ListPuppets()
		if err != nil {
			t.Fatalf("list puppets: %v", err)
		}
	})
	return viewsBuiltin
}

type dashboardData struct {
	sessions int
	cards    int
	preview  []byte
}

func dashboardFixtures(t testing.TB, d dashboardData) dashboardFixture {
	t.Helper()
	names := uitest.AdversarialNames
	puppets := append(append([]config.Puppet(nil), builtinPuppetsForViews(t)...), userPuppet(60, 20))
	statuses := []session.Status{session.StatusRunning, session.StatusWaiting, session.StatusTerminated}
	skillNames := []string{"architecture", "clean-code", "golang", "plan-writing", "日本語のスキル"}

	var skills []config.Skill
	for i, n := range skillNames {
		skills = append(skills, config.Skill{ID: fmt.Sprintf("skill-%d", i), Name: n})
	}
	var cards []config.IDCard
	for i := range d.cards {
		c := config.IDCard{
			ID:        fmt.Sprintf("card-%d", i),
			Name:      names[i%len(names)],
			Driver:    "claude",
			Model:     names[(i+3)%len(names)],
			Puppet:    puppets[i%len(puppets)].Name,
			FaceStyle: []string{"happy", "focused", "thinking", ""}[i%4],
		}
		for j := 0; j <= i%len(skills); j++ {
			c.SkillIDs = append(c.SkillIDs, skills[j].ID)
		}
		cards = append(cards, c)
	}
	var sessions []session.Snapshot
	base := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	for i := range d.sessions {
		sessions = append(sessions, session.Snapshot{
			ID:         fmt.Sprintf("session-%d-0123456789-abcdef", i),
			CardID:     fmt.Sprintf("card-%d", i%max(1, d.cards)),
			Name:       names[i%len(names)],
			PID:        2000 + i,
			WorkingDir: "/home/user/projects/a-rather-long-directory-name/with/segments",
			StartedAt:  base.Add(time.Duration(i) * time.Minute),
			Status:     statuses[i%len(statuses)],
		})
	}
	return dashboardFixture{Cards: cards, Sessions: sessions, Skills: skills, Puppets: puppets}
}

var previewContentsForDashboard = [][]byte{ //nolint:gochecknoglobals // shared test fixtures
	[]byte("hello world\nthe last line\n"),
	[]byte(strings.Repeat("漢字", 120) + "\n" + strings.Repeat("🚀 ab ", 80) + "\nlast words\n"),
	[]byte(strings.Repeat("abcdefghij", 1000) + "\nlast words\n"),
	[]byte("\x1b[1;31mred\x1b[0m " + strings.Repeat("\x1b[32mgreen\x1b[0m ", 40) + "\nlast words\n\x1b]8;;https://example.com/never-ends"),
	nil,
}

func newDashboard(t testing.TB, w, rows int, d dashboardData) *views.Dashboard {
	t.Helper()
	dash := views.NewDashboard(views.DashboardCallbacks{})
	dash.SetSize(w, rows-views.CoordinatorRows)
	setDashboardData(dash, dashboardFixtures(t, d))
	if len(d.preview) > 0 && dash.CenterSessionID() != "" {
		dash.SetCenterData(
			models.SessionCenterData{
				SessionID: dash.CenterSessionID(),
				Reports:   []contracts.SessionReport{{Kind: "report", Text: string(d.preview)}},
			},
		)
	}
	return dash
}

// assertDashboardShape checks the whole contract.
func assertDashboardShape(t *testing.T, d *views.Dashboard, w, rows int, label string) {
	t.Helper()
	out := d.View()
	lines := strings.Split(out, "\n")
	if len(lines) != rows {
		t.Errorf("%s: %d lines, want %d (terminal rows):\n%s", label, len(lines), rows, ansi.Strip(out))
		return
	}
	header := lines[0]
	if ansi.StringWidth(header) > w || strings.TrimSpace(ansi.Strip(lines[1])) != "" {
		t.Errorf("%s: header rows malformed:\n%s", label, ansi.Strip(out))
	}
	if got := ansi.StringWidth(lines[rows-1]); got > w {
		t.Errorf("%s: footer is %d columns wide:\n%s", label, got, ansi.Strip(lines[rows-1]))
	}
	body := strings.Join(lines[2:rows-1], "\n")
	uitest.AssertExactRect(t, body, w, rows-dashboardChrome, label+" body")
	assertPaneBorders(t, body, d, w, rows-dashboardChrome, label)
}

func TestDashboardRenameLayoutAndScopedFooter(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{OnRenameSession: func(string, string) tea.Cmd {
		return func() tea.Msg { return nil }
	}})
	d.SetSize(80, 24-views.CoordinatorRows)
	d.SetDashboardScope("dashboard", 1)
	setDashboardData(d, dashboardFixture{Sessions: []session.Snapshot{{
		ID:   "session-id",
		Name: strings.Repeat("長いセッション名", 12),
	}}})
	d.TogglePane()
	d.SessionList().SetSelectedByID("session-id")
	footer := ansi.Strip(strings.Split(d.View(), "\n")[23])
	if !strings.Contains(footer, "e=Rename") {
		t.Fatalf("scoped 80-column sessions footer omits rename: %q", footer)
	}
	d.Update(tea.KeyPressMsg{Text: "e"})
	d.Update(tea.KeyPressMsg{Code: tea.KeyEnter})
	longErr := errors.New("write /" + strings.Repeat("long-config-dir/", 50) + "sessions/s.json: permission denied")
	if !d.CompleteRename("session-id", longErr) {
		t.Fatal("failed to apply matching rename result")
	}
	assertRenameDialogFits(t, d, 80, 24)
	d.SetSize(120, 40-views.CoordinatorRows)
	assertRenameDialogFits(t, d, 120, 40)
}

func assertRenameDialogFits(t *testing.T, d *views.Dashboard, width, height int) {
	t.Helper()
	view := d.View()
	if got := lipgloss.Height(view); got != height {
		t.Fatalf("rename dialog height at %dx%d is %d, want %d", width, height, got, height)
	}
	for row, line := range strings.Split(view, "\n") {
		if got := ansi.StringWidth(line); got > width {
			t.Fatalf("rename dialog row %d is %d columns at width %d", row, got, width)
		}
	}
	for _, control := range []string{"Save failed:", "Enter: save", "Esc: cancel"} {
		if !strings.Contains(view, control) {
			t.Fatalf("rename dialog at %dx%d hides %q", width, height, control)
		}
	}
}

func assertPaneBorders(t *testing.T, body string, d *views.Dashboard, w, bodyRows int, label string) {
	t.Helper()
	cw, pw := d.CardsWidth(), d.CenterWidth()
	cols := []int{cw - 1, cw, cw + pw - 1, cw + pw, w - 1}
	for y := range bodyRows {
		for _, x := range cols {
			got := uitest.Region(body, x, y, 1, 1)[0]
			var want string
			switch y {
			case 0:
				want = map[int]string{cw - 1: "┐", cw: "╭", cw + pw - 1: "╮", cw + pw: "┌", w - 1: "┐"}[x]
			case bodyRows - 1:
				want = map[int]string{cw - 1: "┘", cw: "╰", cw + pw - 1: "╯", cw + pw: "└", w - 1: "┘"}[x]
			default:
				want = "│"
			}
			if got != want {
				t.Errorf("%s: body row %d column %d is %q, want pane border %q (cards=%d preview=%d):\n%s",
					label, y, x, got, want, cw, pw, body)
				return
			}
		}
	}
}

// eachSize calls fn for every width x terminal-rows combination.
func eachSize(widths, rowsList []int, fn func(w, rows int)) {
	for _, w := range widths {
		for _, rows := range rowsList {
			fn(w, rows)
		}
	}
}

func TestDashboardLayoutSweep(t *testing.T) {
	n := 0
	eachSize([]int{80, 81, 85, 90, 100, 112, 120, 130, 150, 161, 220}, []int{24, 60}, func(w, rows int) {
		for _, sessions := range []int{0, 1, 20} {
			for _, focus := range []views.Pane{views.PaneCards, views.PaneSessions} {
				data := dashboardData{
					sessions: sessions,
					cards:    []int{0, 3, 12}[n%3],
					preview:  previewContentsForDashboard[n%len(previewContentsForDashboard)],
				}
				n++
				d := newDashboard(t, w, rows, data)
				if focus == views.PaneSessions {
					d.TogglePane()
				}
				label := fmt.Sprintf("%dx%d sessions=%d cards=%d focus=%d case#%d", w, rows, sessions, data.cards, focus, n)
				assertDashboardShape(t, d, w, rows, label)
			}
		}
	})
}

// TestDashboardSearchStates: the search line replaces the blank spacer under
// each pane title, so it must not change the render's size or move a border.
func TestDashboardSearchStates(t *testing.T) {
	eachSize([]int{80, 90, 100, 120, 161}, []int{24, 40}, func(w, rows int) {
		for _, focus := range []views.Pane{views.PaneCards, views.PaneSessions} {
			for _, query := range []string{"a", "漢字", "zzzz", strings.Repeat("long query ", 10)} {
				assertSearchState(t, w, rows, focus, query)
			}
		}
	})
}

func assertSearchState(t *testing.T, w, rows int, focus views.Pane, query string) {
	t.Helper()
	d := newDashboard(t, w, rows, dashboardData{sessions: 8, cards: 6})
	if focus == views.PaneSessions {
		d.TogglePane()
	}
	d.Update(tea.KeyPressMsg{Code: 0, Text: "/"})
	for _, r := range query {
		d.Update(tea.KeyPressMsg{Code: 0, Text: string(r)})
	}
	label := fmt.Sprintf("%dx%d focus=%d searching %q", w, rows, focus, query)
	assertDashboardShape(t, d, w, rows, label)
	if focus == views.PaneCards && !strings.Contains(ansi.Strip(d.View()), "Search: ") {
		t.Errorf("%s: no search line in the cards pane title", label)
	}
	d.Update(tea.KeyPressMsg{Code: tea.KeyEnter}) // confirm: "Filter: ..." replaces "Search: ..."
	assertDashboardShape(t, d, w, rows, label+" confirmed")
}

// TestDashboardLongSearchQueryFits: the "Search: ..." / "Filter: ..." line under
// a pane title used to be written untruncated, so a query wider than the pane
// wrapped inside it and the dashboard grew by one to four rows (2 to 4 at 100
// columns with an 80-character query). The label stays and the head of the
// query is clipped: the end is where the user is typing.
func TestDashboardLongSearchQueryFits(t *testing.T) {
	for _, w := range []int{80, 100, 130} {
		for _, focus := range []views.Pane{views.PaneCards, views.PaneSessions} {
			d := newDashboard(t, w, 30, dashboardData{sessions: 3, cards: 3})
			if focus == views.PaneSessions {
				d.TogglePane()
			}
			d.Update(tea.KeyPressMsg{Code: 0, Text: "/"})
			for range 80 {
				d.Update(tea.KeyPressMsg{Code: 0, Text: "q"})
			}
			assertDashboardShape(t, d, w, 30, fmt.Sprintf("%d focus=%d", w, focus))
		}
	}
}

func TestDashboardPaneContentBaselinesAcrossResizeAndStates(t *testing.T) {
	for _, size := range []struct{ width, height int }{{80, 24}, {120, 40}, {160, 45}} {
		loaded := dashboardFixtures(t, dashboardData{sessions: 3, cards: 3})
		loaded.Cards[0].Name = "Aligned card"
		for i := range loaded.Sessions {
			loaded.Sessions[i].Name = fmt.Sprintf("Aligned session %d", i)
			loaded.Sessions[i].StartedAt = time.Date(2026, 1, 2, i, 0, 0, 0, time.UTC)
		}
		dash := views.NewDashboard(views.DashboardCallbacks{})
		dash.SetSize(size.width, size.height-views.CoordinatorRows)
		setDashboardData(dash, loaded)
		assertDashboardContentBaselines(t, dash, size.width, "initial cards focus")

		// Selection and scrolling must not change the selected/unselected text
		// origin relative to the pane title or the preview metadata.
		dash.Update(tea.KeyPressMsg{Code: tea.KeyDown})
		assertDashboardContentBaselines(t, dash, size.width, "card selection")
		dash.TogglePane()
		dash.Update(tea.KeyPressMsg{Code: tea.KeyDown})
		assertDashboardContentBaselines(t, dash, size.width, "session selection/scroll")

		// Search/filter title rows keep the same cell baseline as list content.
		dash.Update(tea.KeyPressMsg{Code: 0, Text: "/"})
		dash.Update(tea.KeyPressMsg{Code: 0, Text: "Aligned"})
		assertDashboardContentBaselines(t, dash, size.width, "session search")
	}

	for _, size := range []struct{ width, height int }{{80, 24}, {120, 40}, {160, 45}} {
		empty := newDashboard(t, size.width, size.height, dashboardData{cards: 3})
		assertDashboardPaneTitles(t, empty, size.width, "empty sessions")
		assertEmptyDashboardPreview(t, empty, size.width, size.height)
	}
}

func setDashboardReportAgent(d *views.Dashboard, name string) {
	setDashboardData(d, dashboardFixture{
		Cards:    []config.IDCard{{ID: "card", Name: name}},
		Sessions: []session.Snapshot{{ID: "worker", CardID: "card", Name: "Worker session", Status: session.StatusRunning}},
	})
}

func TestDashboardReportsShowEachRecordedAgent(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(120, 40-views.CoordinatorRows)
	setDashboardReportAgent(d, "Agent A")
	d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
		{AuthorSessionID: "worker", AuthorCardName: "Agent B", Kind: "completed", Text: "B finished"},
		{AuthorSessionID: "worker", AuthorCardName: "Agent A", Kind: "completed", Text: "A finished"},
		{AuthorSessionID: "worker", Kind: "completed", Text: "Legacy report"},
	}})
	rows := uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 40)
	for i, want := range []struct{ header, body string }{
		{"Agent B [completed]", "B finished"},
		{"Agent A [completed]", "A finished"},
		{"Unknown agent [completed]", "Legacy report"},
	} {
		found := false
		for j := 1; j < len(rows); j++ {
			if strings.HasPrefix(strings.TrimSpace(rows[j-1]), want.header) && strings.TrimSpace(rows[j]) == want.body {
				rows, found = rows[j+1:], true
				break
			}
		}
		if !found {
			t.Fatalf("report %d lost attribution or order: %q, remaining rows %q", i, want.header, rows)
		}
	}
}

func TestDashboardReportAtMinimumSize(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(80, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Worker A")
	d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
		{
			AuthorSessionID: "worker",
			AuthorCardName:  "Worker A",
			Kind:            "completed",
			Text:            "Body",
			CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		},
	}})
	view := d.View()
	assertDashboardShape(t, d, 80, 24, "report at minimum size")
	rows := uitest.Region(view, d.CardsWidth()+1, 0, d.CenterWidth()-2, 24)
	center := strings.Join(rows, "\n")
	_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
	if !found || !strings.Contains(body, "Worker A") || !strings.Contains(body, "12:34") || !strings.Contains(body, "Body") {
		t.Fatalf("report attribution, time or body missing below divider:\n%s", center)
	}
}

func TestDashboardReportAtHeaderBreakpoint(t *testing.T) {
	for _, width := range []int{96, 97} {
		t.Run(strconv.Itoa(width), func(t *testing.T) {
			d := views.NewDashboard(views.DashboardCallbacks{})
			d.SetSize(width, 24-views.CoordinatorRows)
			setDashboardReportAgent(d, "界 Worker")
			d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
				{
					AuthorSessionID: "worker",
					AuthorCardName:  "界 Worker",
					Kind:            "completed",
					Text:            "Body",
					CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
				},
			}})
			view := d.View()
			assertDashboardShape(t, d, width, 24, "report at header breakpoint")
			center := strings.Join(uitest.Region(view, d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
			_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
			if !found || !strings.Contains(body, "界 Worker") || !strings.Contains(body, "12:34") || !strings.Contains(body, "Body") {
				t.Fatalf("report attribution, time or body missing below divider:\n%s", center)
			}
		})
	}
}

func TestDashboardOlderReportAtHeaderBreakpoint(t *testing.T) {
	for _, width := range []int{96, 97} {
		t.Run(strconv.Itoa(width), func(t *testing.T) {
			d := views.NewDashboard(views.DashboardCallbacks{})
			d.SetSize(width, 24-views.CoordinatorRows)
			setDashboardReportAgent(d, "界 Worker")
			d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
				{
					AuthorSessionID: "worker", AuthorCardName: "界 Worker",
					Kind:      "completed",
					Text:      "one\ntwo\nthree\nfour\nfive\nsix\nseven",
					CreatedAt: time.Date(2026, 11, 16, 12, 35, 0, 0, time.Local),
				},
				{
					AuthorSessionID: "worker", AuthorCardName: "界 Worker",
					Kind:      "completed",
					Text:      "Older body",
					CreatedAt: time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
				},
			}})
			view := d.View()
			assertDashboardShape(t, d, width, 24, "older report at header breakpoint")
			rows := uitest.Region(view, d.CardsWidth()+1, 0, d.CenterWidth()-2, 24)
			found := false
			for i := 1; i < len(rows); i++ {
				if strings.HasPrefix(strings.TrimSpace(rows[i-1]), "界 Worker") &&
					strings.HasPrefix(strings.TrimSpace(rows[i]), "Older body") && strings.Contains(rows[i-1], "12:34") {
					found = true
				}
			}
			if !found {
				t.Fatalf("older report attribution and preview missing on consecutive rows:\n%s", strings.Join(rows, "\n"))
			}
		})
	}
}

func TestDashboardTwoRowReportPreservesKind(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(96, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "界 Worker")
	d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
		{
			AuthorSessionID: "worker", AuthorCardName: "界 Worker",
			Kind:      "completed",
			Text:      "one\ntwo\nthree\nfour\nfive\nsix\nseven",
			CreatedAt: time.Date(2026, 11, 16, 12, 35, 0, 0, time.Local),
		},
		{
			AuthorSessionID: "worker",
			AuthorCardName:  "界 Worker",
			Kind:            "blocked",
			Text:            "Older body",
			CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		},
	}})
	rows := uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24)
	for i := 1; i < len(rows); i++ {
		if strings.Contains(rows[i-1], "界 Worker [blocked]") && strings.Contains(rows[i-1], "12:34") &&
			strings.TrimSpace(rows[i]) == "Older body" {
			return
		}
	}
	t.Fatalf("older report kind or preview missing:\n%s", strings.Join(rows, "\n"))
}

func TestDashboardCompactReportKeepsShortAuthor(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(92, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Li")
	d.SetCenterData(models.SessionCenterData{
		SessionID: "worker",
		Stale:     true,
		Warnings:  []string{strings.Repeat("warning ", 80)},
		Reports: []contracts.SessionReport{
			{
				AuthorSessionID: "worker",
				AuthorCardName:  "Li",
				Text:            "Need you",
				CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
			},
		},
	})
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
	if !strings.Contains(center, "Li 12:34 Need you") {
		t.Fatalf("compact report missing attribution or preview:\n%s", center)
	}
}

func TestDashboardCompactReportShortensPreviewForAuthor(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(92, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Analyst")
	d.SetCenterData(models.SessionCenterData{
		SessionID: "worker",
		Stale:     true,
		Warnings:  []string{strings.Repeat("warning ", 80)},
		Reports: []contracts.SessionReport{
			{
				AuthorSessionID: "worker",
				AuthorCardName:  "Analyst",
				Text:            "Fix the problem",
				CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
			},
		},
	})
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
	if !strings.Contains(center, "Analyst 12:34 Fix") {
		t.Fatalf("compact report missing attribution or preview:\n%s", center)
	}
}

func TestDashboardTwoRowReportKindOnPreviewRow(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(96, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Integration Agent")
	d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
		{
			AuthorSessionID: "worker", AuthorCardName: "Integration Agent",
			Kind:      "completed",
			Text:      "one\ntwo\nthree\nfour\nfive\nsix\nseven",
			CreatedAt: time.Date(2026, 11, 16, 12, 35, 0, 0, time.Local),
		},
		{
			AuthorSessionID: "worker",
			AuthorCardName:  "Integration Agent",
			Kind:            "blocked",
			Text:            "Go",
			CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		},
	}})
	rows := uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24)
	for i := 1; i < len(rows); i++ {
		if strings.Contains(rows[i-1], "Integration Agent [blocked]") && strings.Contains(rows[i-1], "12:34") &&
			strings.TrimSpace(rows[i]) == "Go" {
			return
		}
	}
	t.Fatalf("older report kind or preview missing:\n%s", strings.Join(rows, "\n"))
}

func TestDashboardWarningsReserveReportAtMinimumSize(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(80, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Worker A")
	d.SetCenterData(models.SessionCenterData{
		SessionID: "worker",
		Stale:     true,
		Warnings:  []string{strings.Repeat("warning ", 80)},
		Reports: []contracts.SessionReport{
			{
				AuthorSessionID: "worker",
				AuthorCardName:  "Worker A",
				Kind:            "blocked",
				Text:            "Go",
				CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
			},
		},
	})
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
	_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
	for _, want := range []string{"[stale]", "Warning:", "Worker A", "12:34 Go"} {
		if !found || !strings.Contains(body, want) {
			t.Fatalf("missing %q below divider:\n%s", want, center)
		}
	}
}

func TestDashboardWarningsReserveWideReportPreview(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(92, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "ReviewBot")
	d.SetCenterData(models.SessionCenterData{
		SessionID: "worker",
		Stale:     true,
		Warnings:  []string{strings.Repeat("warning ", 80)},
		Reports: []contracts.SessionReport{
			{
				AuthorSessionID: "worker",
				AuthorCardName:  "ReviewBot",
				Kind:            "blocked",
				Text:            "再確認して",
				CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
			},
		},
	})
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
	_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
	for _, want := range []string{"[stale]", "Warning:", "ReviewBot", "12:34", "再確認して"} {
		if !found || !strings.Contains(body, want) {
			t.Fatalf("missing %q below divider:\n%s", want, center)
		}
	}
}

func TestDashboardCompactWideReportPreview(t *testing.T) {
	for _, width := range []int{82, 92} {
		t.Run(strconv.Itoa(width), func(t *testing.T) {
			d := views.NewDashboard(views.DashboardCallbacks{})
			d.SetSize(width, 24-views.CoordinatorRows)
			setDashboardReportAgent(d, "Review")
			d.SetCenterData(models.SessionCenterData{
				SessionID: "worker",
				Stale:     true,
				Warnings:  []string{strings.Repeat("warning ", 80)},
				Reports: []contracts.SessionReport{
					{
						AuthorSessionID: "worker", AuthorCardName: "Review",
						Kind:      "blocked",
						Text:      "再確認して",
						CreatedAt: time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
					},
				},
			})
			center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
			_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
			for _, want := range []string{"[stale]", "Warning:", "Review", "12:34", "再確"} {
				if !found || !strings.Contains(body, want) {
					t.Fatalf("missing %q below divider:\n%s", want, center)
				}
			}
		})
	}
}

func TestDashboardSplitReportKindFitsAuthor(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(85, 24-views.CoordinatorRows)
	setDashboardReportAgent(d, "Li")
	d.SetCenterData(models.SessionCenterData{SessionID: "worker", Reports: []contracts.SessionReport{
		{
			AuthorSessionID: "worker",
			AuthorCardName:  "Li",
			Kind:            "blocked",
			Text:            "Need help",
			CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		},
	}})
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 24), "\n")
	_, body, found := strings.Cut(center, strings.Repeat("─", d.CenterWidth()-2))
	for _, want := range []string{"Li [blocked]", "12:34", "Need help"} {
		if !found || !strings.Contains(body, want) {
			t.Fatalf("missing %q below divider:\n%s", want, center)
		}
	}
}

func assertEmptyDashboardPreview(t *testing.T, dash *views.Dashboard, width, height int) {
	t.Helper()
	plain := ansi.Strip(dash.View())
	rows := strings.Split(plain, "\n")
	var wordRows []int
	for rowIndex, row := range rows {
		if strings.Contains(row, "session") || strings.Contains(row, "selected") {
			wordRows = append(wordRows, rowIndex)
		}
	}
	if len(wordRows) == 0 {
		t.Fatalf("empty %dx%d dashboard lost the preview placeholder words:\n%s", width, height, plain)
	}
	if !strings.Contains(plain, "session") || !strings.Contains(plain, "Select") {
		t.Errorf("empty %dx%d dashboard should retain complete session/selected words:\n%s", width, height, plain)
	}

	assertDashboardShape(t, dash, width, height, fmt.Sprintf("empty dashboard %dx%d", width, height))
}

func assertDashboardContentBaselines(t *testing.T, dash *views.Dashboard, width int, state string) {
	t.Helper()
	rows := strings.Split(ansi.Strip(dash.View()), "\n")
	cardTitle, ok := findCellColumn(rows, "ID Cards", 0)
	if !ok || cardTitle != 3 {
		t.Errorf("%s width=%d: card title column=%d found=%v, want 3", state, width, cardTitle, ok)
	}
	activeTitle, ok := findCellColumn(rows, "Active Sessions", 0)
	if !ok || activeTitle != dash.CardsWidth()+dash.CenterWidth()+3 {
		t.Errorf("%s width=%d: sessions title column=%d found=%v, want %d", state, width, activeTitle, ok,
			dash.CardsWidth()+dash.CenterWidth()+3)
	}
	sessionStart := dash.CardsWidth() + dash.CenterWidth()
	sessionNames := findAllCellColumns(rows, "Aligned session", sessionStart, width)
	if len(sessionNames) == 0 {
		t.Errorf("%s width=%d: no session names found after pane origin", state, width)
	}
	for _, column := range sessionNames {
		if column != sessionStart+3 {
			t.Errorf("%s width=%d: session text column=%d, want %d", state, width, column, sessionStart+3)
		}
	}
	cardBorder, ok := findCellColumn(rows, "╭", dash.CardsWidth())
	if !ok || cardBorder != 3 {
		t.Errorf("%s width=%d: card border column=%d found=%v, want 3", state, width, cardBorder, ok)
	}
}

func assertDashboardPaneTitles(t *testing.T, dash *views.Dashboard, width int, state string) {
	t.Helper()
	rows := strings.Split(ansi.Strip(dash.View()), "\n")
	for _, title := range []struct {
		text string
		want int
	}{{"ID Cards", 3}, {"Active Sessions", dash.CardsWidth() + dash.CenterWidth() + 3}} {
		got, ok := findCellColumn(rows, title.text, 0)
		if !ok || got != title.want {
			t.Errorf("%s width=%d: %q column=%d found=%v, want %d", state, width, title.text, got, ok, title.want)
		}
	}
}

func findCellColumn(rows []string, text string, maxColumn int) (int, bool) {
	for _, row := range rows {
		before, _, found := strings.Cut(row, text)
		if !found {
			continue
		}
		column := ansi.StringWidth(before)
		if maxColumn == 0 || column+ansi.StringWidth(text) <= maxColumn {
			return column, true
		}
	}
	return 0, false
}

func findAllCellColumns(rows []string, text string, minColumn, maxColumn int) []int {
	var columns []int
	for _, row := range rows {
		search := row
		base := 0
		if minColumn > 0 {
			search = ansi.TruncateLeft(row, minColumn, "")
			base = minColumn
		}
		for offset := 0; offset < len(search); {
			relative := strings.Index(search[offset:], text)
			if relative < 0 {
				break
			}
			byteIndex := offset + relative
			column := base + ansi.StringWidth(search[:byteIndex])
			if (maxColumn == 0 || column+ansi.StringWidth(text) <= maxColumn) && column >= minColumn {
				columns = append(columns, column)
			}
			offset = byteIndex + len(text)
		}
	}
	return columns
}

// TestDashboardFocusedBorderColour: the focused pane's border is drawn in the
// primary colour and the other outer pane's in grey, and Tab moves the focus.
// It reads a body row below the lists' items, where the only "│" runes are the
// outer panes' left and right borders (a selected list item draws its own
// primary-coloured bar higher up).
func TestDashboardFocusedBorderColour(t *testing.T) {
	bar := func(c color.Color) string { return lipgloss.NewStyle().Foreground(c).Render("│") }
	focused, plain := bar(styles.PrimaryColor), bar(styles.Gray)

	for _, rows := range []int{24, 40} {
		d := newDashboard(t, 100, rows, dashboardData{sessions: 2, cards: 2})
		for _, tc := range []struct {
			pane                views.Pane
			wantLeft, wantRight string
			description         string
		}{
			{views.PaneCards, focused, plain, "cards focused"},
			{views.PaneSessions, plain, focused, "sessions focused"},
		} {
			if d.FocusedPane() != tc.pane {
				d.TogglePane()
			}
			lines := strings.Split(d.View(), "\n")
			row := lines[len(lines)-5] // a blank row inside the panes, above the help line
			if !strings.HasPrefix(row, tc.wantLeft) || !strings.HasSuffix(row, tc.wantRight) {
				t.Errorf("rows=%d %s: cards border/sessions border colours wrong in %q", rows, tc.description, row)
			}
		}
	}
}

// TestDashboardDeleteModalFillsTheScreen: opening the delete modal replaces
// the dashboard with lipgloss.Place(d.Width, d.Height, ...), and d.Height is
// the terminal rows minus 4, so the screen shrinks by four rows when the modal
// opens and grows back when it closes.
func TestDashboardDeleteModalFillsTheScreen(t *testing.T) {
	for _, w := range []int{80, 100, 160} {
		for _, rows := range []int{24, 40} {
			d := newDashboard(t, w, rows, dashboardData{sessions: 2, cards: 2})
			d.Update(tea.KeyPressMsg{Code: tea.KeyBackspace}) // focus is on cards: delete-card modal
			if !d.DeleteModal().IsOpen() {
				t.Fatal("delete modal did not open")
			}
			uitest.AssertExactRect(t, d.View(), w, rows, fmt.Sprintf("%dx%d modal open", w, rows))
		}
	}
}

// TestDashboardDeleteModalIsCentredAndIntact: the overlay is exactly the
// screen's size, the modal's text is there and it sits in the vertical middle.
func TestDashboardDeleteModalIsCentredAndIntact(t *testing.T) {
	eachSize([]int{80, 100, 160}, []int{24, 40}, func(w, rows int) {
		d := newDashboard(t, w, rows, dashboardData{sessions: 2, cards: 2})
		d.Update(tea.KeyPressMsg{Code: tea.KeyBackspace})
		if !d.DeleteModal().IsOpen() {
			t.Fatal("delete modal did not open")
		}
		out := d.View()
		label := fmt.Sprintf("%dx%d modal open", w, rows)
		uitest.AssertExactRect(t, out, w, rows, label)
		if !strings.Contains(ansi.Strip(out), "Delete this ID card?") {
			t.Errorf("%s: modal content missing:\n%s", label, ansi.Strip(out))
		}
		if gapTop, gapBottom := verticalGaps(out); gapTop-gapBottom > 1 || gapBottom-gapTop > 1 {
			t.Errorf("%s: modal off-centre vertically (gap above %d, below %d)", label, gapTop, gapBottom)
		}
	})
}

// verticalGaps returns the blank rows above and below the non-blank content.
func verticalGaps(out string) (int, int) {
	rows := strings.Split(ansi.Strip(out), "\n")
	top, bottom := -1, -1
	for i, r := range rows {
		if strings.TrimSpace(r) == "" {
			continue
		}
		if top < 0 {
			top = i
		}
		bottom = i
	}
	return top, len(rows) - 1 - bottom
}

// TestDashboardFooterFitsWidth: the footer key legend used to be a fixed 150
// columns wide, so it was cut off (or wrapped) on anything narrower. It now
// shows the navigation group, the focused pane's group and the global group,
// and gives up groups, not characters, as the terminal narrows.
func TestDashboardFooterFitsWidth(t *testing.T) {
	for w := 1; w <= 200; w++ {
		for _, focus := range []views.Pane{views.PaneCards, views.PaneSessions} {
			d := newDashboard(t, w, 30, dashboardData{sessions: 1, cards: 1})
			if focus == views.PaneSessions {
				d.TogglePane()
			}
			lines := strings.Split(d.View(), "\n")
			if got := ansi.StringWidth(lines[len(lines)-1]); got > w {
				t.Errorf("width %d focus %d: footer is %d columns wide", w, focus, got)
			}
		}
	}
}

// TestDashboardFooterShowsFocusedPaneKeys: at every width from the 80-column
// minimum the footer carries the focused pane's keys, never the other pane's,
// and always q=Quit.
func TestDashboardFooterShowsFocusedPaneKeys(t *testing.T) {
	for w := views.MinTerminalWidth; w <= 200; w++ {
		for _, tc := range []struct {
			pane        views.Pane
			want, other string
		}{
			{views.PaneCards, "[Card] Enter=Launch", "[Session]"},
			{views.PaneSessions, "[Session] Enter=Attach/Relaunch", "[Card]"},
		} {
			d := newDashboard(t, w, 30, dashboardData{sessions: 1, cards: 1})
			if d.FocusedPane() != tc.pane {
				d.TogglePane()
			}
			lines := strings.Split(ansi.Strip(d.View()), "\n")
			footer := lines[len(lines)-1]
			wantPane := tc.want
			if tc.pane == views.PaneSessions {
				wantPane = "[Session]"
			}
			missingPane := !strings.Contains(footer, wantPane)
			if missingPane || strings.Contains(footer, tc.other) || !strings.Contains(footer, "q=Quit") {
				t.Errorf("width %d focus %d: footer %q, want %q, not %q, and q=Quit", w, tc.pane, footer, tc.want, tc.other)
			}
		}
	}
	minimum := newDashboard(t, views.MinTerminalWidth, 30, dashboardData{sessions: 1, cards: 1})
	minimum.TogglePane()
	minimumFooter := strings.Split(ansi.Strip(minimum.View()), "\n")
	if footer := minimumFooter[len(minimumFooter)-1]; !strings.Contains(footer, "t=Terminal") || !strings.Contains(footer, "q=Quit") {
		t.Fatalf("minimum-width session footer lacks terminal/quit shortcuts: %q", footer)
	}
	// With room to spare, the whole legend of the focused pane is there.
	d := newDashboard(t, 200, 30, dashboardData{sessions: 1, cards: 1})
	lines := strings.Split(ansi.Strip(d.View()), "\n")
	footer := lines[len(lines)-1]
	for _, want := range []string{"[Nav] Tab", "[Card] Enter=Launch n=New e=Edit", "[Global] M=MCP w=Workspaces c=Settings q=Quit"} {
		if !strings.Contains(footer, want) {
			t.Errorf("wide footer %q is missing %q", footer, want)
		}
	}
}

func TestScopedDashboardFooterKeepsBackNavigationAtMinimumWidth(t *testing.T) {
	for _, pane := range []views.Pane{views.PaneCards, views.PaneSessions} {
		d := newDashboard(t, views.MinTerminalWidth, 30, dashboardData{sessions: 1, cards: 1})
		d.SetDashboardScope("dashboard", 1)
		if pane == views.PaneSessions {
			d.TogglePane()
		}
		lines := strings.Split(ansi.Strip(d.View()), "\n")
		footer := lines[len(lines)-1]
		if !strings.Contains(footer, "Esc=Dashboards") || !strings.Contains(footer, "q=Quit") {
			t.Errorf("pane %v: missing navigation or quit in %q", pane, footer)
		}
	}
}

// TestDashboardSizeNeverNegative: below the minimum terminal size the
// dashboard is not drawn (the coordinator shows a notice) but it is still
// sized; its panes must not get a negative width, which would panic the
// renderer.
func TestDashboardSizeNeverNegative(t *testing.T) {
	for w := 1; w < views.MinTerminalWidth; w++ {
		d := newDashboard(t, w, views.MinTerminalHeight, dashboardData{sessions: 1, cards: 1})
		if d.CenterWidth() < 0 || d.CardsWidth() < 0 {
			t.Errorf("width %d: cards %d preview %d", w, d.CardsWidth(), d.CenterWidth())
		}
		_ = d.View()
	}
}

func TestDashboardCardPaginationAtMinimumSize(t *testing.T) {
	fixture := dashboardFixtures(t, dashboardData{cards: 3})
	for i := range fixture.Cards {
		fixture.Cards[i].Name = fmt.Sprintf("Card %d", i+1)
	}
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(80, 24-views.CoordinatorRows)
	two := fixture
	two.Cards = fixture.Cards[:2]
	setDashboardData(d, two)
	check := func(want, absent []string) {
		t.Helper()
		view := ansi.Strip(d.View())
		for _, s := range want {
			if !strings.Contains(view, s) {
				t.Errorf("missing %q:\n%s", s, view)
			}
		}
		for _, s := range absent {
			if strings.Contains(view, s) {
				t.Errorf("unexpected %q:\n%s", s, view)
			}
		}
	}
	assertDashboardShape(t, d, 80, 24, "two cards")
	check([]string{"Card 1", "Card 2"}, []string{"1/2"})
	setDashboardData(d, fixture)
	assertDashboardShape(t, d, 80, 24, "three cards")
	check([]string{"Card 1", "Card 2", "1/2"}, []string{"Card 3"})
	d.Update(tea.KeyPressMsg{Code: tea.KeyDown})
	d.Update(tea.KeyPressMsg{Code: tea.KeyDown})
	check([]string{"Card 3", "2/2"}, []string{"Card 1"})
	d.SetSize(80, 28-views.CoordinatorRows)
	assertDashboardShape(t, d, 80, 28, "resized")
	check([]string{"Card 1", "Card 2", "Card 3"}, []string{"2/2"})
	d.SetSize(80, 24-views.CoordinatorRows)
	check([]string{"Card 3", "2/2"}, []string{"Card 1"})
	d.Update(tea.KeyPressMsg{Text: "/"})
	d.Update(tea.KeyPressMsg{Text: "1"})
	check([]string{"Card 1"}, []string{"1/2", "2/2", "Card 3"})
	d.Update(tea.KeyPressMsg{Text: "x"})
	check(nil, []string{"1/2", "2/2", "Card 1"})
	for range len("1x") {
		d.Update(tea.KeyPressMsg{Code: tea.KeyBackspace})
	}
	check([]string{"Card 1", "Card 2", "1/2"}, nil)
}

func TestDashboardRetainsCatFaceAtMinimumWidth(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(80, 24-views.CoordinatorRows)
	c := components.NewCardList(components.CardListCallbacks{})
	c.SetRows([]models.CardRow{{ID: "cat", Name: "Cat", PuppetName: "cat", PuppetBuiltin: true}})
	c.SetSize(d.CardsWidth()-2, 18)
	out := ansi.Strip(c.View())
	if !strings.Contains(out, "(  o o  )") {
		t.Errorf("cat face cropped at card pane width %d:\n%s", d.CardsWidth(), out)
	}
}

func TestDashboardFitsCardsWithoutCapabilities(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(80, 28-views.CoordinatorRows)
	data := dashboardFixtures(t, dashboardData{cards: 3})
	for i := range data.Cards {
		data.Cards[i].SkillIDs = nil
	}
	setDashboardData(d, data)
	assertDashboardShape(t, d, 80, 28, "three cards without capabilities")
}

func TestDashboardSessionHeaderDoesNotCropBuiltin(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(90, 30-views.CoordinatorRows)
	data := dashboardFixtures(t, dashboardData{cards: 1, sessions: 1})
	data.Cards[0].Puppet = "cat"
	setDashboardData(d, data)
	d.FocusSession(data.Sessions[0].ID)
	center := strings.Join(uitest.Region(d.View(), d.CardsWidth()+1, 0, d.CenterWidth()-2, 30), "\n")
	if strings.Contains(center, "o o") && !strings.Contains(center, "(  o o  )") {
		t.Fatalf("session portrait cropped at 90x30:\n%s", center)
	}
}

func TestDashboardSessionHeaderKeepsWholeTextPuppet(t *testing.T) {
	d := views.NewDashboard(views.DashboardCallbacks{})
	d.SetSize(120, 30-views.CoordinatorRows)
	data := dashboardFixtures(t, dashboardData{cards: 1, sessions: 1})
	data.Puppets = append(data.Puppets, config.Puppet{
		ID: "external-owl", Name: "owl", Lines: []string{"[owl-eyes]", "[owl-body]"},
	})
	data.Cards[0].Puppet = "external-owl"
	setDashboardData(d, data)
	d.FocusSession(data.Sessions[0].ID)
	for _, width := range []int{120, 90, 120} {
		d.SetSize(width, 30-views.CoordinatorRows)
		center := ansi.Strip(d.Center().View())
		if !strings.Contains(center, "Started:") {
			t.Fatalf("no session fields at %d columns:\n%s", width, center)
		}
		if width == 120 && !strings.Contains(center, "[owl-eyes]") {
			t.Errorf("text puppet absent at %d columns:\n%s", width, center)
		}
		if width == 90 && strings.Contains(center, "[owl-") && !strings.Contains(center, "[owl-eyes]") {
			t.Errorf("text puppet cropped at %d columns:\n%s", width, center)
		}
	}
}
