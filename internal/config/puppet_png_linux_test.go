//go:build linux

package config_test

import (
	"os"
	"path/filepath"
	"strings"
	"syscall"
	"testing"

	"github.com/BlackGiack/kankuro/internal/config"
)

func TestSyncPuppetPNGSkipsFIFO(t *testing.T) {
	dir := t.TempDir()
	fifo := filepath.Join(dir, "pipe.png")
	if err := syscall.Mkfifo(fifo, 0600); err != nil {
		t.Fatal(err)
	}
	fixture, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "valid.png"), fixture, 0600); err != nil {
		t.Fatal(err)
	}
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{dir}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err == nil || !strings.Contains(err.Error(), "pipe.png: not a regular file") {
		t.Fatalf("sync warning: %v", err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, p := range puppets {
		if p.Name == "valid" && p.Raster.Valid() {
			return
		}
	}
	t.Fatal("valid sibling was not synced")
}
