//go:build e2e

package e2e_test

import (
	"path/filepath"
	"testing"
	"time"

	tuitest "github.com/microsoft/tui-test/bindings/go"
)

func TestSettingsInventoryJourney(t *testing.T) {
	j := newConfigJourney(
		t,
		"settings",
		"KANKURO_SETTINGS_E2E_ARTIFACT_DIR",
		"go test -tags=e2e ./tests/e2e -run '^TestSettingsInventoryJourney$' -count=1 -timeout=3m -v",
		[]string{"settings-120x40.png", "settings-80x24.png", "settings-edit-80x24.png"},
	)
	j.expect("Dashboards")
	j.press("Enter")
	j.expect("Active Sessions")
	j.press("c")
	j.expect("Settings")
	j.expect("Puppet Sources")
	j.expect("MCP Servers")
	captureSettings(t, j, "settings-120x40", "Settings inventory and controls appear at 120×40.")
	j.press("e")
	j.expect("Edit Settings")
	j.expect("Manage MCP Servers")
	for range 8 {
		j.press("Tab")
	}
	j.press("Enter")
	j.expect("MCP Servers")
	j.expect("[ New MCP ]")
	j.press("Down")
	j.press("Enter")
	j.expect("MCP Server Configuration")
	j.press("Escape")
	j.expect("MCP Servers")
	j.press("Escape")
	j.expect("Edit Settings")
	j.press("Escape")
	j.expect("e=edit")
	j.absent("Manage Puppet Sources")
	j.absent("Use $PATH")
	j.resize(80, 24)
	j.expect("Puppet Sources")
	j.expect("MCP Servers")
	j.expect("e=edit")
	j.absent("Manage Puppet Sources")
	j.absent("Use $PATH")
	captureSettings(t, j, "settings-80x24", "Settings inventory and help fit at 80×24.")
	j.press("e")
	j.expect("Manage MCP Servers")
	j.expect("Esc=cancel")
	captureSettings(t, j, "settings-edit-80x24", "All management actions and cancel help fit at 80×24.")
	j.press("Escape")
	j.expect("e=edit")
	j.press("Escape")
	j.expect("Active Sessions")
	j.press("q")
	timeout := 10 * time.Second
	must(t, j.terminal.WaitExit(tuitest.WaitOptions{Timeout: &timeout}))
	assertNativeExit(t, j.terminal)
}

func captureSettings(t *testing.T, j *mcpJourney, name, assertion string) {
	t.Helper()
	_, err := j.terminal.Screenshot(filepath.Join(j.artifacts, name+".png"), tuitest.ScreenshotOptions{})
	must(t, err)
	j.run.Captures = append(j.run.Captures, mcpCapture{File: name + ".png", Size: j.size, Assertion: assertion, At: time.Now().UTC()})
}
