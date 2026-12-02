package ui

import (
	"testing"

	"github.com/BlackGiack/kankuro/internal/session"
)

// newTestManager is session.NewManager plus a Cleanup that shuts it down. It
// is a copy of the one in main_test.go (package ui_test), which this package
// cannot see; see there for why the cleanup order is safe.
func newTestManager(t testing.TB, configDir string, repo session.WorkspaceReader, opts ...session.Option) *session.Manager {
	t.Helper()
	sm := session.NewManager(configDir, repo, append([]session.Option{session.Option{ImmediateStartup: true}}, opts...)...)
	t.Cleanup(func() { sm.Shutdown() })
	return sm
}
