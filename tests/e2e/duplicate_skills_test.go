//go:build e2e

package e2e_test

import (
	"context"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/configstartup"
	tuitest "github.com/microsoft/tui-test/bindings/go"
	"github.com/microsoft/tui-test/bindings/go/tuitesttest"
)

const skillLabelsJourneyCommand = "go test -tags=e2e ./tests/e2e -run '^TestDuplicateSkillLabelsJourney$' -count=1 -timeout=3m -v"
const cardEditorHeightCommand = "go test -tags=e2e ./tests/e2e -run '^TestCardEditorHeightJourney$' -count=1 -timeout=3m -v"

// TestDuplicateSkillLabelsJourney captures real editor rows without a model.
func TestDuplicateSkillLabelsJourney(t *testing.T) {
	j := newSkillLabelsJourney(t, "duplicate-skills", skillLabelsJourneyCommand, 0)
	j.expect("Dashboards")
	j.press("Enter")
	j.expect("Active Sessions")
	j.press("n")
	j.expect("New ID Card")
	for range 20 {
		screen, err := j.terminal.Text(tuitest.TextOptions{})
		must(t, err)
		if strings.Contains(screen, "format (team-skills)") && strings.Contains(screen, "format (local-skills)") {
			break
		}
		j.press("Tab")
	}
	captureSkillLabels(j, "duplicate-skills-120x40")
	j.resize(80, 24)
	captureSkillLabels(j, "duplicate-skills-80x24")
	exitSkillEditor(j)
}

func TestCardEditorHeightJourney(t *testing.T) {
	j := newSkillLabelsJourney(t, "card-editor-height", cardEditorHeightCommand, 25)
	j.expect("Dashboards")
	j.press("Enter")
	j.expect("Active Sessions")
	j.press("n")
	j.expect("New ID Card")
	j.resize(160, 60)
	captureCapabilityHeight(j, 20)

	// With the optional panes hidden, reverse Tab wraps from Name to Skills.
	j.press("Shift+Tab")
	j.expect("Esc=cancel | ctrl+e=sources ctrl+s=selected")
	for range 22 {
		j.press("Down")
	}
	j.press("Space")
	j.expect("[x] resize-skill-18")
	j.resize(80, 24)
	captureCapabilityHeight(j, 2)
	j.expect("[x] resize-skill-18")
	j.resize(160, 60)
	j.expect("[x] resize-skill-18")
	exitSkillEditor(j)
}

func captureCapabilityHeight(j *mcpJourney, items int) {
	j.t.Helper()
	deadline := time.Now().Add(10 * time.Second)
	for {
		screen, err := j.terminal.Text(tuitest.TextOptions{})
		must(j.t, err)
		rows := strings.Split(screen, "\n")
		height := j.size[1]
		_, skills, _ := strings.Cut(screen, "Skills (")
		visible := strings.Count(skills, "[ ] ") + strings.Count(skills, "[x] ")
		overflow := slices.ContainsFunc(rows, func(row string) bool {
			return strings.Trim(row, "│ ") == "..."
		})
		if len(rows) >= height && strings.HasPrefix(rows[height-2], "╰") &&
			strings.HasPrefix(rows[height-1], "Enter=save") && visible == items && overflow {
			break
		}
		if time.Now().After(deadline) {
			j.t.Fatalf("expected %d skills and the legend on row %d:\n%s", items, height, screen)
		}
		time.Sleep(50 * time.Millisecond)
	}
	name := fmt.Sprintf("card-editor-%dx%d.png", j.size[0], j.size[1])
	_, err := j.terminal.Screenshot(filepath.Join(j.artifacts, name), tuitest.ScreenshotOptions{})
	must(j.t, err)
	assertion := fmt.Sprintf("Shows %d skill rows, overflow, and the frame border immediately above the legend on the last row.", items)
	j.run.Captures = append(j.run.Captures, mcpCapture{File: name, Size: j.size, Assertion: assertion, At: time.Now().UTC()})
}

func exitSkillEditor(j *mcpJourney) {
	j.t.Helper()
	j.press("Escape")
	j.expect("Active Sessions")
	j.press("q")
	timeout := 10 * time.Second
	must(j.t, j.terminal.WaitExit(tuitest.WaitOptions{Timeout: &timeout}))
	assertNativeExit(j.t, j.terminal)
}

func captureSkillLabels(j *mcpJourney, name string) {
	j.t.Helper()
	j.expect("format (team-skills)")
	j.expect("format (local-skills)")
	screen, err := j.terminal.Text(tuitest.TextOptions{})
	must(j.t, err)
	found := map[string]bool{}
	for row := range strings.SplitSeq(screen, "\n") {
		for _, label := range []string{"format (team-skills)", "format (local-skills)"} {
			if strings.Contains(row, label) && strings.Contains(row, "[ ]") {
				found[label] = true
			}
		}
	}
	if len(found) != 2 {
		j.t.Fatalf("both distinct skill rows must be visible: %s", screen)
	}
	_, err = j.terminal.Screenshot(filepath.Join(j.artifacts, name+".png"), tuitest.ScreenshotOptions{})
	must(j.t, err)
	j.run.Captures = append(
		j.run.Captures,
		mcpCapture{
			File:      name + ".png",
			Size:      j.size,
			Assertion: "Both format rows and their distinct team-skills and local-skills source labels are visible.",
			At:        time.Now().UTC(),
		},
	)
}

func seedSkillLabels(t *testing.T, sandbox, configDir string, extraSkills int) *config.FileRepository {
	t.Helper()
	must(t, os.MkdirAll(configDir, 0o700))
	must(t, configstartup.PrepareStartup(configDir))
	repo, err := config.NewFileRepository(configDir)
	must(t, err)
	settings := config.DefaultAppSettings()
	settings.ShowPersonasInCardEditor = false
	settings.ShowMCPsInCardEditor = false
	must(t, repo.SaveAppSettings(settings))
	roots := []string{filepath.Join(sandbox, "team-skills"), filepath.Join(sandbox, "local-skills")}
	for _, root := range roots {
		must(t, os.MkdirAll(filepath.Join(root, "format"), 0o755))
	}
	for i := range extraSkills {
		must(t, os.MkdirAll(filepath.Join(roots[0], fmt.Sprintf("resize-skill-%02d", i)), 0o755))
	}
	must(t, repo.SaveSkillSources(roots))
	must(t, repo.SyncSkillsFromSources())
	skills, err := repo.ListSkills()
	must(t, err)
	found := make(map[string]bool)
	for _, skill := range skills {
		for _, root := range roots {
			if skill.ID == config.SkillIDFromSource(filepath.Join(root, "format")) && skill.Name == "format" {
				found[root] = true
			}
		}
	}
	if len(found) != len(roots) {
		t.Fatalf("duplicate skill discovery: %+v", skills)
	}
	return repo
}

func newSkillLabelsJourney(t *testing.T, name, command string, extraSkills int) *mcpJourney {
	t.Helper()
	root, err := filepath.Abs("../..")
	must(t, err)
	sandbox := t.TempDir()
	configDir := filepath.Join(sandbox, "config")
	repo := seedSkillLabels(t, sandbox, configDir, extraSkills)
	artifacts := filepath.Join(root, "tests/e2e/artifacts", name)
	if override := os.Getenv("KANKURO_SKILL_E2E_ARTIFACT_DIR"); override != "" {
		artifacts, err = filepath.Abs(override)
		must(t, err)
		if name != "duplicate-skills" {
			artifacts = filepath.Join(artifacts, name)
		}
	}
	must(t, os.MkdirAll(artifacts, 0o700))
	for _, file := range []string{
		"duplicate-skills-120x40.png", "duplicate-skills-80x24.png",
		"card-editor-160x60.png", "card-editor-80x24.png", "failure.png", "result.json",
	} {
		if removeErr := os.Remove(filepath.Join(artifacts, file)); removeErr != nil && !os.IsNotExist(removeErr) {
			t.Fatal(removeErr)
		}
	}
	run := &mcpJourneyRun{
		Command:     command,
		Revision:    "WORKTREE",
		Fingerprint: sourceFingerprint(t, root),
		StartedAt:   time.Now().UTC(),
	}
	t.Cleanup(func() { finishMCPJourney(t, root, artifacts, run) })
	binary := filepath.Join(sandbox, "kankuro")
	ctx, cancel := context.WithTimeout(context.Background(), time.Minute)
	defer cancel()
	build := exec.CommandContext(ctx, "go", "build", "-o", binary, ".")
	build.Dir = root
	if output, buildErr := build.CombinedOutput(); buildErr != nil {
		t.Fatalf("build Kankuro: %v\n%s", buildErr, output)
	}
	// No native-agent config, conversations, credentials or user files are copied.
	env := map[string]string{
		"HOME": sandbox, "XDG_CONFIG_HOME": filepath.Join(sandbox, "xdg-config"),
		"XDG_DATA_HOME": filepath.Join(sandbox, "xdg-data"), "XDG_STATE_HOME": filepath.Join(sandbox, "xdg-state"),
		"XDG_CACHE_HOME": filepath.Join(sandbox, "xdg-cache"), "KANKURO_CONFIG_DIR": configDir,
		"KANKURO_TMP_DIR": filepath.Join(sandbox, "tmp"), "TERM": "xterm-256color", "COLORTERM": "truecolor",
	}
	terminal := tuitesttest.New(t, tuitesttest.Options{
		Prefix: "kankuro-skill-labels", Program: binary,
		Client: tuitest.ClientOptions{Recording: &tuitest.AutomaticRecording{Mode: tuitest.RecordingDisabled}},
		Spawn:  tuitest.SpawnOptions{Cols: new(uint16(120)), Rows: new(uint16(40)), Cwd: sandbox, Env: env, WaitReady: new(false)},
	})
	j := &mcpJourney{t: t, terminal: terminal, repo: repo, artifacts: artifacts, run: run, size: [2]int{120, 40}}
	t.Cleanup(func() {
		if !t.Failed() {
			return
		}
		if _, captureErr := terminal.Screenshot(filepath.Join(artifacts, "failure.png"), tuitest.ScreenshotOptions{}); captureErr != nil {
			t.Logf("failure screenshot: %v", captureErr)
		}
		if text, textErr := terminal.Text(tuitest.TextOptions{}); textErr == nil {
			t.Logf("Skill label journey terminal:\n%s", text)
		}
		if signalErr := terminal.Signal("SIGTERM"); signalErr != nil {
			t.Logf("shutdown signal: %v", signalErr)
		}
	})
	return j
}
