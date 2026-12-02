//go:build unix

package session

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"syscall"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/google/uuid"
)

func TestFailedLaunchUsesValidatedTrustWhenRecordDisappears(t *testing.T) {
	for _, tracked := range []bool{false, true} {
		t.Run(strconv.FormatBool(tracked), func(t *testing.T) { checkDisappearingTrustRecord(t, tracked) })
	}
}

//nolint:govet // Assertions independently check the rollback effects.
func checkDisappearingTrustRecord(t *testing.T, tracked bool) {
	t.Helper()
	home := t.TempDir()
	t.Setenv("HOME", home)
	tmp := t.TempDir()
	t.Setenv("KANKURO_TMP_DIR", tmp)
	dir := t.TempDir()
	repo, err := config.NewFileRepository(dir)
	if err != nil {
		t.Fatal(err)
	}
	manager := NewManager(dir, repo)
	t.Cleanup(func() { manager.Shutdown() })
	id := uuid.NewString()
	working := filepath.Join(tmp, id, "workspace")
	if err := os.MkdirAll(working, 0700); err != nil {
		t.Fatal(err)
	}
	if err := driver.NewCodexCLIDriver().PrepareWorkspace(context.Background(), working); err != nil {
		t.Fatal(err)
	}
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(context.Background(), working); err != nil {
		t.Fatal(err)
	}
	marker, err := manager.workspaceTrustPath(id)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(filepath.Dir(marker), 0700); err != nil {
		t.Fatal(err)
	}
	if err := syscall.Mkfifo(marker, 0600); err != nil {
		t.Fatal(err)
	}
	drivers := []string{}
	if tracked {
		drivers = append(drivers, driver.NewAntigravityCLIDriver().WorkspaceTrustID())
	}
	encoded, err := json.Marshal(workspaceTrustRecord{WorkingDir: working, Drivers: drivers})
	if err != nil {
		t.Fatal(err)
	}
	writerResult := make(chan error, 1)
	go func() {
		file, openErr := os.OpenFile(marker, os.O_WRONLY, 0)
		if openErr != nil {
			writerResult <- openErr
			return
		}
		_, writeErr := file.Write(encoded)
		// Unlink while the first reader still holds the FIFO, before its read returns.
		removeErr := os.Remove(marker)
		writerResult <- errors.Join(writeErr, removeErr, file.Close())
	}()
	spawnErr := errors.New("spawn failed")
	err = manager.cleanupNewTemporaryWorkspace(id, config.IDCard{UseTmpWorkspace: true}, true, working, tracked, spawnErr)
	if writerErr := <-writerResult; writerErr != nil {
		t.Fatal(writerErr)
	}
	var cleanupErr *TemporaryTrustCleanupError
	if !errors.Is(err, spawnErr) || errors.As(err, &cleanupErr) {
		t.Fatalf("unexpected rollback: %v", err)
	}
	codex, err := os.ReadFile(filepath.Join(home, ".codex/config.toml"))
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(codex), working) {
		t.Fatalf("untracked Codex grant removed: %s", codex)
	}
	agy, err := os.ReadFile(filepath.Join(home, ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	if hasGrant := strings.Contains(string(agy), working); hasGrant == tracked {
		t.Fatalf("unexpected Agy grant after cleanup (tracked=%v): %s", tracked, agy)
	}
	if _, err := os.Stat(filepath.Dir(working)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("temporary root retained: %v", err)
	}
}
