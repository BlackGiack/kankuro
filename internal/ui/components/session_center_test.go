package components_test

import (
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
	"github.com/charmbracelet/x/ansi"
)

func TestSessionCenterReportsFitAndSanitize(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSize(20, 4)
	p.SetSession(&models.SessionRow{ID: "one"})
	p.SetData(
		models.SessionCenterData{
			SessionID: "one",
			Reports: []contracts.SessionReport{
				{CreatedAt: time.Unix(0, 0), Kind: "progress", Text: "\x1b[31mhello\x1b[0m 世界\nsecond"},
				{Text: "older"},
			},
		},
	)
	got := p.View()
	if strings.Contains(got, "\x1b[31m") || !strings.Contains(got, "hello") {
		t.Fatalf("unsafe or missing report: %q", got)
	}
	lines := strings.Split(got, "\n")
	if len(lines) > 4 {
		t.Fatalf("height %d", len(lines))
	}
	for _, line := range lines {
		if ansi.StringWidth(line) > 20 {
			t.Fatalf("wide line: %q", line)
		}
	}
	p.SetSession(&models.SessionRow{ID: "two"})
	if strings.Contains(p.View(), "hello") {
		t.Fatal("old session content survived selection")
	}
	p.SetSize(0, 0)
	if p.View() != "" || p.ReportLimit() != 0 {
		t.Fatal("zero size not safe")
	}
}

func TestSessionCenterReportAttribution(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSize(80, 11)
	row := models.SessionRow{ID: "worker-id", Name: "Worker A", CardID: "fixture-card", CardName: "Fixture Card"}
	p.SetSession(&row)
	report := contracts.SessionReport{
		AuthorSessionID: row.ID,
		AuthorCardName:  row.CardName,
		Kind:            "completed",
		Text:            "first line\nsecond line",
		CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
	}
	setReport := func() {
		p.SetData(models.SessionCenterData{SessionID: row.ID, Reports: []contracts.SessionReport{report}})
	}
	setReport()
	header := "Fixture Card [completed] · 2026-11-16 12:34"
	if got := p.View(); !strings.Contains(got, styles.ReportHeaderStyle.Render(header)) ||
		!strings.Contains(ansi.Strip(got), "first line\nsecond line") {
		t.Fatalf("missing styled header or body: %q", got)
	}
	if got := p.View(); !strings.Contains(got, "\nfirst line\nsecond line") {
		t.Fatalf("report body unexpectedly styled: %q", got)
	}
	row.Name = "Renamed"
	p.SetSession(&row)
	if got := ansi.Strip(p.View()); !strings.Contains(got, header) || strings.Contains(got, "Renamed [completed]") {
		t.Fatalf("session rename affected attribution: %q", got)
	}
	row.CardName = "Renamed Card"
	p.SetSession(&row)
	if got := ansi.Strip(p.View()); !strings.Contains(got, header) || strings.Contains(got, "Renamed Card [completed]") {
		t.Fatalf("card rename changed retained attribution: %q", got)
	}
	report.AuthorCardName = ""
	report.AuthorCardID = row.CardID
	setReport()
	if got := ansi.Strip(p.View()); !strings.Contains(got, "fixture-card [completed]") {
		t.Fatalf("card ID fallback missing: %q", got)
	}
	report.AuthorCardID = ""
	setReport()
	if got := ansi.Strip(p.View()); !strings.Contains(got, "Unknown agent [completed]") {
		t.Fatalf("unresolved report used the selected card: %q", got)
	}
	report.AuthorSessionID = ""
	setReport()
	if got := ansi.Strip(p.View()); !strings.Contains(got, "Unknown agent [completed]") {
		t.Fatalf("unknown author missing: %q", got)
	}
}

func TestSessionCenterNarrowReportAttribution(t *testing.T) {
	p := components.NewSessionCenter()
	row := models.SessionRow{ID: "s", Name: "Session", CardName: "界界界\n\x1b[31mLong worker\x1b[0m\tname"}
	p.SetSession(&row)
	p.SetData(
		models.SessionCenterData{
			SessionID: row.ID,
			Reports: []contracts.SessionReport{
				{
					AuthorSessionID: row.ID,
					AuthorCardName:  row.CardName,
					Kind:            "blocked",
					Text:            "readable body\nsecond line",
					CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
				},
			},
		},
	)
	for _, size := range []struct{ width, height int }{{24, 4}, {30, 1}} {
		p.SetSize(size.width, size.height)
		got := p.View()
		plain := ansi.Strip(got)
		if strings.ContainsAny(plain, "\t\x1b") || strings.Contains(got, "\x1b[31m") || !strings.Contains(plain, "12:34") ||
			!strings.Contains(plain, "read") {
			t.Fatalf("unsafe or unreadable %dx%d view: %q", size.width, size.height, got)
		}
		for line := range strings.SplitSeq(got, "\n") {
			if ansi.StringWidth(line) > size.width {
				t.Fatalf("wide row: %q", line)
			}
		}
		if len(strings.Split(got, "\n")) > size.height {
			t.Fatalf("too many rows: %q", got)
		}
	}
}

func TestSessionCenterVeryNarrowReport(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSession(&models.SessionRow{ID: "s", Name: "Session", CardName: "Worker A"})
	p.SetData(models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{
		{
			AuthorSessionID: "s",
			AuthorCardName:  "Worker A",
			Kind:            "completed",
			Text:            "Body",
			CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		},
	}})
	for _, height := range []int{2, 3} {
		p.SetSize(8, height)
		got := ansi.Strip(p.View())
		if !strings.Contains(got, "Worker A") || !strings.Contains(got, "12:34") || !strings.Contains(got, "Bo") {
			t.Fatalf("height %d lost attribution, time or body: %q", height, got)
		}
	}
}

func TestSessionCenterCompactPreviewKeepsShortAuthor(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSize(17, 1)
	p.SetSession(&models.SessionRow{ID: "s", Name: "Session", CardName: "Li"})
	for _, tc := range []struct{ body, want string }{
		{"Need you", "Li 12:34 Need you"},
		{"Need you to investigate", "Li 12:34 Need ..."},
	} {
		p.SetData(models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{{
			AuthorSessionID: "s", AuthorCardName: "Li", Text: tc.body, CreatedAt: time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
		}}})
		if got := ansi.Strip(p.View()); got != tc.want {
			t.Fatalf("got %q, want %q", got, tc.want)
		}
	}
}

func TestSessionCenterKeepsSessionHeaderAboveBody(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSize(50, 20)
	row := models.SessionRow{
		ID: "session-id", Name: "Selected session", Status: "running",
		WorkingDir: "/work/project", StartedAt: time.Date(2026, 1, 1, 13, 4, 5, 0, time.UTC),
		CardName: "Active card", PuppetName: "custom", PuppetLines: []string{"puppet-artwork"},
	}
	p.SetSession(&row)
	row.PuppetLines[0] = "other-artwork"
	p.SetData(models.SessionCenterData{
		SessionID: row.ID, Workspace: &contracts.SessionWorkspaceResult{Kind: contracts.WorkspaceDirectory, WorkingDir: row.WorkingDir},
	})
	view := ansi.Strip(p.View())
	lines := strings.Split(view, "\n")
	wantLines := []string{
		"Selected session",
		"Running",
		"ID: session-id",
		"WS: /work/project",
		"Started: 13:04:05",
		"Card: Active card",
		"",
		strings.Repeat("─", 50),
		"Directory: /work/project",
	}
	if len(lines) != len(wantLines) {
		t.Fatalf("unexpected header and body rows:\n%s", view)
	}
	for i, want := range wantLines {
		line := strings.TrimSpace(lines[i])
		if !strings.HasPrefix(line, want) || (want == "" && line != "") {
			t.Fatalf("row %d should start with %q in:\n%s", i, want, view)
		}
	}
	if !strings.Contains(lines[0], "puppet-artwork") || strings.Contains(view, "other-artwork") {
		t.Fatalf("session artwork missing or aliased:\n%s", view)
	}

	row.Name, row.Status = "Renamed session", "waiting"
	p.SetSession(&row)
	view = ansi.Strip(p.View())
	if !strings.Contains(view, "Renamed session") || !strings.Contains(view, "Waiting") ||
		!strings.Contains(view, "other-artwork") || !strings.Contains(view, "Directory: /work/project") {
		t.Fatalf("same-session refresh lost metadata or body:\n%s", view)
	}
	p.SetData(
		models.SessionCenterData{SessionID: row.ID, Reports: []contracts.SessionReport{{Text: "First authored report", Kind: "progress"}}},
	)
	view = ansi.Strip(p.View())
	if !strings.Contains(view, "Renamed session") || !strings.Contains(view, "First authored report") ||
		strings.Contains(view, "Directory:") {
		t.Fatalf("report did not take over the body beneath the header:\n%s", view)
	}
	p.SetSession(&models.SessionRow{ID: "next-session", Status: "terminated"})
	p.SetData(models.SessionCenterData{SessionID: row.ID, Reports: []contracts.SessionReport{{Text: "Late report"}}})
	view = ansi.Strip(p.View())
	if !strings.Contains(view, "next-session") || !strings.Contains(view, "Terminated") || !strings.Contains(view, "Loading…") ||
		strings.Contains(view, "Renamed session") || strings.Contains(view, "report") {
		t.Fatalf("new selection retained the previous session:\n%s", view)
	}
}

func TestSessionCenterReservesSpaceForBody(t *testing.T) {
	p := components.NewSessionCenter()
	row := models.SessionRow{
		ID: "session-id", Name: strings.Repeat("界", 24), Status: "running",
		WorkingDir: "/long/workspace/path/project", CardName: "card",
		PuppetName: "custom", PuppetLines: []string{"puppet-artwork"},
	}
	p.SetSession(&row)
	p.SetData(models.SessionCenterData{SessionID: row.ID, Reports: []contracts.SessionReport{{Text: "report text"}}})
	for _, tc := range []struct {
		width, height, limit int
		art                  bool
	}{{50, 20, 10, true}, {20, 16, 6, false}, {50, 4, 1, false}, {20, 2, 1, false}, {50, 1, 1, false}} {
		p.SetSize(tc.width, tc.height)
		view := ansi.Strip(p.View())
		if strings.Contains(view, "puppet-artwork") != tc.art || !strings.Contains(view, "report text") {
			t.Fatalf("%dx%d rendered unexpected header or body:\n%s", tc.width, tc.height, view)
		}
		if got := p.ReportLimit(); got != tc.limit {
			t.Fatalf("%dx%d report limit = %d, want %d", tc.width, tc.height, got, tc.limit)
		}
		lines := strings.Split(view, "\n")
		if len(lines) > tc.height {
			t.Fatalf("%dx%d rendered %d rows", tc.width, tc.height, len(lines))
		}
		for _, line := range lines {
			if ansi.StringWidth(line) > tc.width {
				t.Fatalf("%dx%d rendered wide line %q", tc.width, tc.height, line)
			}
		}
		if tc.width == 20 && tc.height == 16 && !strings.Contains(view, "project") {
			t.Fatalf("workspace tail missing from:\n%s", view)
		}
	}
}

//nolint:gocognit // The table checks several distinct rendering boundaries.
func TestSessionCenterWorkspaceNamesCannotForgeRows(t *testing.T) {
	target := "target\nWarning: forged\t\x01end"
	cases := []struct {
		name      string
		workspace contracts.SessionWorkspaceResult
		want      []string
	}{
		{
			name: "git paths",
			workspace: contracts.SessionWorkspaceResult{
				Kind:           contracts.WorkspaceGit,
				RepositoryRoot: "/repo",
				GitEntries: []contracts.GitEntry{
					{IndexStatus: '?', WorktreeStatus: '?', Path: "actual\n?? forged\t\x01end", OriginalPath: "old\nWarning: forged"},
				},
			},
			want: []string{"?? actual ?? forged", "old Warning: forged"},
		},
		{
			name: "directory name and symlink",
			workspace: contracts.SessionWorkspaceResult{
				Kind:       contracts.WorkspaceDirectory,
				WorkingDir: "/workspace",
				Entries:    []contracts.DirectoryEntry{{Name: "link\n?? forged\t\x01end", SymlinkTarget: &target}},
			},
			want: []string{"link ?? forged", "target Warning: forged"},
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			p := components.NewSessionCenter()
			p.SetSize(200, 10)
			p.SetSession(&models.SessionRow{ID: "s"})
			p.SetData(models.SessionCenterData{SessionID: "s", Workspace: &tc.workspace})
			got := p.View()
			if strings.ContainsAny(got, "\t\x01") {
				t.Fatalf("control character leaked: %q", got)
			}
			for _, want := range tc.want {
				if !strings.Contains(got, want) {
					t.Errorf("missing sanitized %q in %q", want, got)
				}
			}
			for line := range strings.SplitSeq(got, "\n") {
				if strings.HasPrefix(line, "?? forged") || strings.HasPrefix(line, "Warning: forged") {
					t.Errorf("filename forged a row: %q", line)
				}
				if ansi.StringWidth(line) > 200 {
					t.Errorf("line overflow: %q", line)
				}
			}
		})
	}
}

func TestSessionCenterPreservesMultilineReport(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSize(80, 8)
	p.SetSession(&models.SessionRow{ID: "s"})
	p.SetData(
		models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{{Text: "first line\nsecond line", Kind: "progress"}}},
	)
	if got := p.View(); !strings.Contains(got, "first line\nsecond line") {
		t.Fatalf("report line breaks lost: %q", got)
	}
}

func TestSessionCenterReportHeaderKeepsKindWhenItFits(t *testing.T) {
	for _, tc := range []struct {
		width    int
		wantTime string
	}{{80, "2026-11-16 12:34"}, {20, "12:34"}} {
		p := components.NewSessionCenter()
		p.SetSize(tc.width, 2)
		p.SetSession(&models.SessionRow{ID: "s", Name: "Session", CardName: "Li"})
		p.SetData(
			models.SessionCenterData{
				SessionID: "s",
				Reports: []contracts.SessionReport{
					{
						AuthorSessionID: "s",
						AuthorCardName:  "Li",
						Kind:            "blocked",
						Text:            "Need input",
						CreatedAt:       time.Date(2026, 11, 16, 12, 34, 0, 0, time.Local),
					},
				},
			},
		)
		got := p.View()
		if !strings.Contains(got, tc.wantTime) || !strings.Contains(got, "blocked") || !strings.Contains(got, "Need input") {
			t.Fatalf("width %d lost metadata or content: %q", tc.width, got)
		}
	}
}

func TestSessionCenterOmitsUntimestampedReport(t *testing.T) {
	p := components.NewSessionCenter()
	p.SetSession(&models.SessionRow{ID: "session"})
	p.SetSize(26, 16)
	p.SetData(models.SessionCenterData{
		SessionID: "session",
		Reports: []contracts.SessionReport{
			{
				Text:      "Newest\nline two\nline three\nline four\nline five\nline six\nline seven",
				CreatedAt: time.Date(2026, 1, 1, 15, 4, 0, 0, time.Local),
			},
			{Text: "Older", CreatedAt: time.Date(2026, 1, 1, 15, 3, 0, 0, time.Local)},
		},
	})
	view := p.View()
	if !strings.Contains(view, "15:04") || !strings.Contains(view, "Newest") || strings.Contains(view, "Older") {
		t.Fatalf("expected only the timestamped newest report: %q", view)
	}
	p.SetSize(12, 3)
	p.SetData(models.SessionCenterData{
		SessionID: "session",
		Warnings:  []string{"warning consumes the available space"},
		Reports: []contracts.SessionReport{{
			Text: "Newest long report", CreatedAt: time.Date(2026, 1, 1, 15, 4, 0, 0, time.Local),
		}},
	})
	if view = ansi.Strip(p.View()); !strings.Contains(view, "15:04 New") {
		t.Fatalf("expected a compact timestamp and clipped body together: %q", view)
	}
}

func TestSessionHeaderFitsFullAndCompactArtwork(t *testing.T) {
	raster := contracts.PuppetRaster{Width: 16, Height: 16, Pixels: make([]uint32, 256)}
	for i := range raster.Pixels {
		raster.Pixels[i] = 0xff0000ff
	}
	center := components.NewSessionCenter()
	center.SetSession(&models.SessionRow{ID: "s", Name: "Session", PuppetRaster: raster})
	center.SetData(models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{{Text: "body"}}})
	for _, tc := range []struct{ width, height, art int }{{50, 20, 16}, {35, 20, 8}, {20, 12, 0}, {50, 20, 16}} {
		center.SetSize(tc.width, tc.height)
		view := ansi.Strip(center.View())
		if !strings.Contains(view, "body") || !strings.Contains(view, "─") {
			t.Fatalf("%dx%d missing body or divider:\n%s", tc.width, tc.height, view)
		}
		if tc.art > 0 && !strings.Contains(view, strings.Repeat("▀", tc.art)) {
			t.Errorf("%dx%d missing %d-column artwork:\n%s", tc.width, tc.height, tc.art, view)
		}
		if tc.art == 0 && strings.Contains(view, "▀") {
			t.Errorf("%dx%d artwork should be omitted", tc.width, tc.height)
		}
	}
}

func TestSessionHeaderBuiltinArtworkIsWholeOrOmitted(t *testing.T) {
	center := components.NewSessionCenter()
	center.SetSession(&models.SessionRow{ID: "s", Name: "Session", PuppetName: "cat", PuppetBuiltin: true})
	center.SetData(models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{{Text: "body"}}})
	for _, tc := range []struct {
		width int
		show  bool
	}{{34, false}, {36, false}, {37, true}, {34, false}} {
		center.SetSize(tc.width, 20)
		output := ansi.Strip(center.View())
		if strings.Contains(output, "o o") != tc.show || (tc.show && !strings.Contains(output, "(  o o  )")) {
			t.Fatalf("width %d: built-in artwork was cropped or missing:\n%s", tc.width, output)
		}
		if !strings.Contains(output, "body") {
			t.Fatalf("width %d: body missing: %s", tc.width, output)
		}
	}
}

func TestSessionHeaderTextArtworkFitsWhole(t *testing.T) {
	center := components.NewSessionCenter()
	center.SetSession(&models.SessionRow{ID: "s", Name: "Session", PuppetName: "owl", PuppetLines: []string{"[owl-eyes]", "[owl-body]"}})
	center.SetData(models.SessionCenterData{SessionID: "s", Reports: []contracts.SessionReport{{Text: "body"}}})
	for _, tc := range []struct {
		width int
		show  bool
	}{{37, true}, {36, false}, {37, true}} {
		center.SetSize(tc.width, 20)
		output := ansi.Strip(center.View())
		if strings.Contains(output, "[owl-") != tc.show || (tc.show && !strings.Contains(output, "[owl-eyes]")) {
			t.Fatalf("width %d: text artwork was cropped or missing:\n%s", tc.width, output)
		}
		if !strings.Contains(output, "body") {
			t.Fatalf("width %d: body missing: %s", tc.width, output)
		}
	}
}
