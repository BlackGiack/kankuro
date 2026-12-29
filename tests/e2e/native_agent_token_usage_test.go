//go:build e2e && token_usage

package e2e_test

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/session"
	tuitest "github.com/microsoft/tui-test/bindings/go"
)

func newJourneyRun(t *testing.T, root string, agent nativeAgent) (*journeyRun, string) {
	t.Helper()
	artifacts := filepath.Join(root, "tests/e2e/artifacts/native-agent")
	if override := os.Getenv("KANKURO_E2E_ARTIFACT_DIR"); override != "" {
		resolved, pathErr := filepath.Abs(override)
		must(t, pathErr)
		artifacts = resolved
	}
	// Only remove this test's known artifacts; never clear an arbitrary supplied directory.
	must(t, os.MkdirAll(artifacts, 0o700))
	for _, name := range []string{"launched.png", "dashboard.png", "workspace-before-report.png", "live-report.png", "conversation-choice.png", "resume-ready.png", "resumed.png", "failure.png", "result.json"} {
		if removeErr := os.Remove(filepath.Join(artifacts, name)); removeErr != nil && !os.IsNotExist(removeErr) {
			t.Fatal(removeErr)
		}
	}
	run := &journeyRun{
		Agent: agent.name, Command: "./tests/e2e/run token-usage",
		Fingerprint: sourceFingerprint(t, root), Revision: "WORKTREE",
		StartedAt: time.Now().UTC(), Size: [2]int{120, 40}, Stage: "setup",
	}
	t.Cleanup(func() {
		if after := sourceFingerprint(t, root); after != run.Fingerprint {
			t.Error("source changed during native E2E run")
		}
		writeJourneyRun(t, run, artifacts)
	})
	return run, artifacts
}

func (j *nativeJourney) launch() session.Data {
	t := j.t
	j.run.Stage = "launch"
	j.expect("Dashboards")
	j.press("Enter")
	j.expect("Native E2E")
	j.press("Enter")
	j.expect("Sub Workspaces:")
	j.press("Enter")
	j.expect("Session launched successfully!")
	first := waitSession(t, j.configDir, 30*time.Second, func(data session.Data) bool { return data.CardID == j.card.ID && data.PID > 0 })
	j.press("Enter")
	// Wait for native UI, not the launcher or an assumed attachment banner.
	waitAgent(t, j.terminal, j.agent.name)
	handleTrust(t, j.terminal, j.agent.name)
	if j.agent.name == "opencode" {
		j.expect(openCodeTestModelName)
	}
	j.capture("launched", "Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI.")

	return first
}

func (j *nativeJourney) detach() {
	j.run.Stage = "detach"
	j.press("Ctrl+K")
	j.expect("Active Sessions")
	// Navigate away and back to establish that ordinary dashboard input works after detach.
	j.press("c")
	j.expect("Settings")
	j.press("Escape")
	j.expect("Active Sessions")
	j.capture("dashboard", "Ctrl+K restored the dashboard; c opened settings and Escape returned using ordinary keyboard input.")
}

func handleTrust(t *testing.T, terminal *tuitest.Client, agent string) {
	t.Helper()
	// Trust prompts differ by CLI. Auto-confirm only known workspace prompts,
	// leaving login/model errors to fail the journey rather than skipping it.
	text, err := terminal.Text(tuitest.TextOptions{})
	must(t, err)
	if agent == "codex" && strings.Contains(text, "trust") {
		must(t, terminal.Press("Enter"))
	}
	if agent == "claude" && strings.Contains(text, "trust") {
		must(t, terminal.Press("Enter"))
	}
}

func waitAgent(t *testing.T, terminal *tuitest.Client, agent string) {
	t.Helper()
	pattern := "ctrl\\+p commands"
	switch agent {
	case "codex":
		pattern = "(?i)codex|trust this"
	case "claude":
		pattern = "(?i)claude|trust this"
	}
	timeout := 45 * time.Second
	must(
		t,
		terminal.GetByText("Session launched successfully!", tuitest.TextSelectorOptions{}).
			Wait(tuitest.LocatorWaitOptions{State: tuitest.Hidden, Timeout: &timeout}),
	)
	must(
		t,
		terminal.GetByText(pattern, tuitest.TextSelectorOptions{Regex: true}).
			First().
			Expect(tuitest.LocatorExpectOptions{Timeout: &timeout}),
	)
	checkAgentFailure(t, terminal)
}
