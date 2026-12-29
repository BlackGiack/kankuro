//go:build linux

package config_test

import (
	"bytes"
	"image"
	"image/png"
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

//nolint:govet // Scenario-scoped errors are checked immediately.
func TestTextFIFORevealsPNGWinner(t *testing.T) {
	root, source := t.TempDir(), t.TempDir()
	var imageBytes bytes.Buffer
	if err := png.Encode(&imageBytes, image.NewNRGBA(image.Rect(0, 0, 1, 1))); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(source, "band-01.png"), imageBytes.Bytes(), 0600); err != nil {
		t.Fatal(err)
	}
	text := filepath.Join(source, "band-01.puppet")
	if err := os.WriteFile(text, []byte("text winner\n"), 0600); err != nil {
		t.Fatal(err)
	}
	repo, err := config.NewFileRepository(root)
	if err != nil {
		t.Fatal(err)
	}
	if err := repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err := repo.SyncPuppetsFromSources(); err == nil || !strings.Contains(err.Error(), "duplicate") {
		t.Fatalf("missing duplicate warning: %v", err)
	}
	if err := os.Remove(text); err != nil {
		t.Fatal(err)
	}
	if err := syscall.Mkfifo(text, 0600); err != nil {
		t.Fatal(err)
	}
	if err := repo.SyncPuppetsFromSources(); err == nil || !strings.Contains(err.Error(), "band-01.puppet") ||
		!strings.Contains(err.Error(), "not a regular file") || strings.Contains(err.Error(), "duplicate") {
		t.Fatalf("incorrect warning: %v", err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	found := false
	for _, puppet := range puppets {
		if puppet.Name == "band-01" {
			found = puppet.Raster.Valid() && strings.HasSuffix(puppet.Source, ".png")
		}
	}
	if !found {
		t.Fatal("PNG did not become the visible winner")
	}
}
