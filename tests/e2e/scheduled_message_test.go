//go:build e2e

package e2e_test

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/configstartup"
	"github.com/BlackGiack/kankuro/internal/session"
	tuitest "github.com/microsoft/tui-test/bindings/go"
	"github.com/microsoft/tui-test/bindings/go/tuitesttest"
)

func TestScheduledHumanMessageJourney(t *testing.T) {
	root, err := filepath.Abs("../..")
	must(t, err)
	sandbox := t.TempDir()
	workspace := filepath.Join(sandbox, "workspace")
	configDir := filepath.Join(sandbox, "config")
	must(t, os.MkdirAll(workspace, 0700))
	must(t, os.MkdirAll(configDir, 0700))
	must(t, configstartup.PrepareStartup(configDir))
	agent := filepath.Join(sandbox, "fake-agent")
	must(
		t,
		os.WriteFile(
			agent,
			[]byte("#!/bin/sh\nprintf 'FAKE_AGENT_READY\\n'\nwhile IFS= read -r line; do printf '%s\\n' \"$line\" >> received.txt; done\n"),
			0700,
		),
	)
	repo, err := config.NewFileRepository(configDir)
	must(t, err)
	must(t, repo.SaveWorkspaceSources([]config.WorkspaceSource{{Path: workspace}}))
	workspaces, err := repo.ListWorkspaces()
	must(t, err)
	card, err := repo.CreateIDCard(
		config.IDCard{DashboardID: "default", Name: "Fake agent", Driver: agent, WorkspaceID: workspaces[0].ID, Puppet: "kankuro"},
	)
	must(t, err)
	binary := filepath.Join(sandbox, "kankuro")
	ctx, cancel := context.WithTimeout(context.Background(), time.Minute)
	defer cancel()
	build := exec.CommandContext(ctx, "go", "build", "-o", binary, ".")
	build.Dir = root
	if out, buildErr := build.CombinedOutput(); buildErr != nil {
		t.Fatalf("build: %v\n%s", buildErr, out)
	}
	env := map[string]string{
		"HOME":               sandbox,
		"XDG_CONFIG_HOME":    filepath.Join(sandbox, "xdg"),
		"KANKURO_CONFIG_DIR": configDir,
		"KANKURO_TMP_DIR":    filepath.Join(sandbox, "tmp"),
		"TERM":               "xterm-256color",
	}
	term := tuitesttest.New(
		t,
		tuitesttest.Options{
			Prefix:  "kankuro-message",
			Program: binary,
			Client:  tuitest.ClientOptions{Recording: &tuitest.AutomaticRecording{Mode: tuitest.RecordingDisabled}},
			Spawn:   tuitest.SpawnOptions{Cols: new(uint16(80)), Rows: new(uint16(24)), Cwd: workspace, Env: env, WaitReady: new(false)},
		},
	)
	t.Cleanup(func() { _ = term.Signal("SIGTERM") })
	press := func(key string) { t.Helper(); must(t, term.Press(key)) }
	expect := func(text string) { t.Helper(); expectWithTimeout(t, term, text, 15*time.Second) }
	expect("Dashboards")
	press("Enter")
	expect("Fake agent")
	press("Enter")
	expect("Sub Workspaces:")
	press("Enter")
	expect("Session launched successfully!")
	created := waitSession(t, configDir, 15*time.Second, func(d session.Data) bool { return d.CardID == card.ID && d.PID > 0 })
	must(t, term.Type("Message target"))
	press("Enter")
	expect("FAKE_AGENT_READY")
	press("Ctrl+K")
	expect("Message target")
	// The normal readiness gate is ten seconds; wait for its deadline before opening the composer.
	remaining := time.Until(created.StartedAt.Add(11 * time.Second))
	if remaining > 0 {
		time.Sleep(remaining)
	}
	press("m")
	expect("Message to Message target")
	must(t, term.Type("one human prompt"))
	for range 5 {
		press("Tab")
	}
	press("Enter")
	expect("Message queued")
	assertSinglePromptReceived(t, workspace)
	press("Escape")
	expect("Active Sessions")
	press("M")
	expect("MCP Servers")
	press("Escape")
	expect("Active Sessions")
	press("m")
	expect("Message to Message target")
	must(t, term.Type("recurring human prompt"))
	for range 3 {
		press("Tab")
	}
	press("Enter") // Every x min
	press("Tab")
	press("Tab") // selected option's input
	must(t, term.Type("1"))
	press("Tab")
	press("Enter")
	expect("Scheduled for")
	press("Escape")
	expect("Active Sessions")
	press("x")
	waitSession(
		t,
		configDir,
		15*time.Second,
		func(d session.Data) bool { return d.ID == created.ID && d.Status == session.StatusTerminated },
	)
	expect("terminated")
	press("Enter")
	expect("FAKE_AGENT_READY")
	waitSession(t, configDir, 15*time.Second, func(d session.Data) bool { return d.ID == created.ID && d.PID > 0 && d.PID != created.PID })
	press("Ctrl+K")
	expect("Active Sessions")
	deadline := time.Now().Add(75 * time.Second)
	for {
		content, readErr := os.ReadFile(filepath.Join(workspace, "received.txt"))
		if readErr == nil && strings.Contains(string(content), "recurring human prompt\n") {
			break
		}
		if time.Now().After(deadline) {
			t.Fatalf("recurring prompt not received after relaunch: %s (%v)", content, readErr)
		}
		time.Sleep(200 * time.Millisecond)
	}
	press("q")
	timeout := 10 * time.Second
	must(t, term.WaitExit(tuitest.WaitOptions{Timeout: &timeout}))
	assertNativeExit(t, term)
}

func assertSinglePromptReceived(t *testing.T, workspace string) {
	t.Helper()
	deadline := time.Now().Add(10 * time.Second)
	for {
		content, readErr := os.ReadFile(filepath.Join(workspace, "received.txt"))
		if readErr == nil && strings.Contains(string(content), "one human prompt\n") {
			if strings.Count(string(content), "one human prompt") != 1 {
				t.Fatalf("duplicate prompt: %q", content)
			}
			break
		}
		if time.Now().After(deadline) {
			t.Fatalf("prompt not received: %s (%v)", content, readErr)
		}
		time.Sleep(100 * time.Millisecond)
	}
}
