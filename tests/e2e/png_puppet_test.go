//go:build e2e

package e2e_test

import (
	"image"
	"image/color"
	"image/png"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/charmbracelet/x/ansi"
	tuitest "github.com/microsoft/tui-test/bindings/go"
)

func TestPNGPuppetJourney(t *testing.T) {
	t.Setenv("NO_COLOR", "")
	t.Setenv("CLICOLOR_FORCE", "1")
	j := newConfigJourney(
		t,
		"png-puppet",
		"KANKURO_PNG_E2E_ARTIFACT_DIR",
		"go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
		[]string{
			"selector.png",
			"selector-80.png",
			"dashboard.png",
			"dashboard-80.png",
			"editor.png",
			"editor-80.png",
			"session.png",
			"session-80.png",
		},
	)
	source := t.TempDir()
	fixture := image.NewRGBA(image.Rect(0, 0, 16, 16))
	for y := 0; y < 16; y++ {
		for x := 0; x < 16; x++ {
			fixture.Set(x, y, color.RGBA{R: 255, G: 200, B: 0, A: 255})
		}
	}
	file, err := os.Create(filepath.Join(source, "25.png"))
	must(t, err)
	must(t, png.Encode(file, fixture))
	must(t, file.Close())

	must(t, j.repo.SavePuppetSources([]string{source}))
	must(t, j.repo.SyncPuppetsFromSources())
	workspace := t.TempDir()
	agent := filepath.Join(workspace, "agent")
	must(t, os.WriteFile(agent, []byte("#!/bin/sh\nprintf 'FAKE_AGENT_READY\\n'\nwhile IFS= read -r line; do :; done\n"), 0700))
	must(t, j.repo.SaveWorkspaceSources([]config.WorkspaceSource{{Path: workspace}}))
	j.expect("Dashboards")
	j.press("Enter")
	j.expect("Active Sessions")
	j.press("n")
	j.expect("New ID Card")
	must(t, j.terminal.Type("PNG test"))
	j.press("Tab")
	must(t, j.terminal.Type(agent))
	for range 3 {
		j.press("Tab")
	}
	j.press("Space")
	j.expect("Workspace")
	j.press("Enter")
	for range 4 {
		j.press("Tab")
	}
	j.press("Space")
	j.expect("Select Puppet")
	// The custom image sorts after the built-ins.
	for range 3 {
		j.press("Right")
	}
	j.expect("▀")
	j.expect("╭────────────────╮")
	assertArtworkCells(t, j, 0, 120, 16, 8)
	captureSettings(t, j, "selector", "PNG half blocks appear in the puppet selector.")
	assertPuppetColor(t, filepath.Join(j.artifacts, "selector.png"))
	j.resize(80, 24)
	j.expect("▀")
	j.expect("╭────────────────╮")
	assertArtworkCells(t, j, 0, 80, 16, 8)
	assertTerminalBounds(t, j, 80, 24)
	captureSettings(t, j, "selector-80", "Selector keeps the PNG visible at the minimum size.")
	assertPuppetColor(t, filepath.Join(j.artifacts, "selector-80.png"))
	j.resize(120, 40)
	j.press("Enter")
	j.press("Enter")
	j.expect("Active Sessions")
	j.expect("PNG test")
	j.expect("▀")
	assertArtworkCells(t, j, 0, 40, 16, 8)
	captureSettings(t, j, "dashboard", "PNG half blocks appear on the saved card.")
	assertPuppetColor(t, filepath.Join(j.artifacts, "dashboard.png"))
	j.resize(80, 24)
	j.expect("▀")
	captureSettings(t, j, "dashboard-80", "PNG artwork remains visible at 80×24.")
	cards, err := j.repo.ListIDCards()
	must(t, err)
	puppets, err := j.repo.ListPuppets()
	must(t, err)
	var id string
	for _, p := range puppets {
		if p.Name == "25" {
			id = p.ID
		}
	}
	if len(cards) != 1 || id == "" || cards[0].Puppet != id {
		t.Fatalf("saved puppet reference: %+v, want %q", cards, id)
	}
	j.resize(120, 40)
	j.press("e")
	j.expect("PNG test")
	j.expect("25")
	j.expect("▀")
	j.expect("┌────────────────┐")
	assertArtworkCells(t, j, 60, 120, 16, 8)
	captureSettings(t, j, "editor", "Reopened editor displays the saved PNG in its photo frame.")
	assertPuppetColorRegion(t, filepath.Join(j.artifacts, "editor.png"), 0.75, 1.0)
	j.resize(80, 24)
	j.expect("25")
	assertArtworkCells(t, j, 40, 80, 10, 5)
	assertTerminalBounds(t, j, 80, 24)
	captureSettings(t, j, "editor-80", "Reopened editor retains the PNG selection at the minimum size.")
	j.resize(120, 40)
	j.press("Escape")
	j.expect("Active Sessions")
	j.press("Enter")
	j.expect("Sub Workspaces:")
	j.press("Enter")
	j.expect("Session launched successfully!")
	must(t, j.terminal.Type("PNG session"))
	j.press("Enter")
	j.expect("FAKE_AGENT_READY")
	j.press("Ctrl+K")
	j.expect("PNG session")
	j.expect("Started:")
	screen, err := j.terminal.Text(tuitest.TextOptions{})
	must(t, err)
	found := false
	for line := range strings.SplitSeq(screen, "\n") {
		if strings.Contains(line, "Started:") && strings.Contains(line, "▀") {
			found = true
		}
	}
	if !found {
		t.Fatalf("session header artwork missing: %s", screen)
	}
	assertArtworkCells(t, j, 40, 96, 16, 8)
	captureSettings(t, j, "session", "Selected session header displays PNG artwork.")
	assertPuppetColorRegion(t, filepath.Join(j.artifacts, "session.png"), 0.40, 0.73)
	j.resize(80, 24)
	j.expect("PNG session")
	assertTerminalBounds(t, j, 80, 24)
	captureSettings(t, j, "session-80", "Session header fits the minimum terminal size; compact layout may hide artwork.")
	j.press("q")
	timeout := 10 * time.Second
	must(t, j.terminal.WaitExit(tuitest.WaitOptions{Timeout: &timeout}))
	assertNativeExit(t, j.terminal)
}

// The fixture has warm yellow pixels absent from the application theme.
func assertPuppetColor(t *testing.T, path string) {
	t.Helper()
	f, err := os.Open(path)
	must(t, err)
	defer f.Close()
	img, err := png.Decode(f)
	must(t, err)
	for y := img.Bounds().Min.Y; y < img.Bounds().Max.Y; y++ {
		for x := img.Bounds().Min.X; x < img.Bounds().Max.X; x++ {
			r, g, b, _ := img.At(x, y).RGBA()
			if r > 0xd000 && g > 0x9000 && b+0x3000 < g {
				return
			}
		}
	}
	t.Fatalf("no yellow puppet pixels in %s", path)
}

// Limit the check to the center pane so the dashboard card cannot satisfy it.
func assertPuppetColorRegion(t *testing.T, path string, left, right float64) {
	t.Helper()
	f, err := os.Open(path)
	must(t, err)
	defer f.Close()
	img, err := png.Decode(f)
	must(t, err)
	b := img.Bounds()
	for y := b.Min.Y; y < b.Max.Y; y++ {
		for x := int(float64(b.Dx()) * left); x < int(float64(b.Dx())*right); x++ {
			r, g, blue, _ := img.At(x, y).RGBA()
			if r > 0xd000 && g > 0x9000 && blue+0x3000 < g {
				return
			}
		}
	}
	t.Fatalf("no puppet color in center pane of %s", path)
}

func assertTerminalBounds(t *testing.T, j *mcpJourney, width, height int) {
	t.Helper()
	screen, err := j.terminal.Text(tuitest.TextOptions{})
	must(t, err)
	rows := strings.Split(screen, "\n")
	if len(rows) > height {
		t.Fatalf("got %d terminal rows, want <= %d", len(rows), height)
	}
	for _, row := range rows {
		if ansi.StringWidth(terminalDisplayRow(row)) > width {
			t.Fatalf("terminal row exceeds %d columns: %q", width, row)
		}
	}
}

func assertArtworkCells(t *testing.T, j *mcpJourney, left, right, width, height int) {
	t.Helper()
	screen, err := j.terminal.Text(tuitest.TextOptions{})
	must(t, err)
	consecutive, start := 0, -1
	for line := range strings.SplitSeq(screen, "\n") {
		region := ansi.Cut(terminalDisplayRow(line), left, right)
		artwork := strings.Repeat("▀", width)
		index := strings.Index(region, artwork)
		exact := index >= 0 && !strings.HasSuffix(region[:index], "▀") &&
			(index+len(artwork) == len(region) || !strings.HasPrefix(region[index+len(artwork):], "▀"))
		if !exact {
			consecutive, start = 0, -1
			continue
		}
		column := ansi.StringWidth(region[:index])
		if column != start {
			start, consecutive = column, 0
		}
		consecutive++
		if consecutive == height {
			return
		}
	}

	t.Fatalf("missing %dx%d artwork in columns %d-%d:\n%s", width, height, left, right, screen)
}

// tui-test may report a blank terminal cell as a tab. Normalize each cell
// before measuring the displayed columns.
func terminalDisplayRow(line string) string {
	return strings.ReplaceAll(ansi.Strip(line), "\t", " ")
}
