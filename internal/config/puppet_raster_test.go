package config_test

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/BlackGiack/kankuro/internal/artwork"
	"github.com/BlackGiack/kankuro/internal/config"
)

func TestPuppetSourceSyncStoresBoundedRaster(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	dir := t.TempDir()
	data, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "25.png"), data, 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{dir}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}

	var stored config.PuppetsFile
	if err = config.ReadYAML(filepath.Join(repo.Dir(), config.PuppetsFilename), &stored); err != nil {
		t.Fatal(err)
	}
	if len(stored.Puppets) != 1 {
		t.Fatalf("got %d stored puppets, want 1", len(stored.Puppets))
	}
	assertRasterSize(t, stored.Puppets[0].Raster, 32, 32)
}

func TestPuppetRegistryNormalizesRasters(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	legacy := artwork.Raster{Width: 10, Height: 10, Pixels: make([]uint32, 100)}
	source := config.PuppetsFile{Puppets: []config.Puppet{
		{ID: "legacy", Raster: legacy},
		{ID: "oversized", Raster: artwork.Raster{Width: 64, Height: 32, Pixels: make([]uint32, 64*32)}},
		{ID: "malformed", Lines: []string{"text fallback"}, Raster: artwork.Raster{Width: 3, Height: 3}},
	}}
	path := filepath.Join(repo.Dir(), config.PuppetsFilename)
	if err = repo.WriteAtomic(path, source); err != nil {
		t.Fatal(err)
	}
	loaded, err := repo.LoadPuppetsFile()
	if err != nil {
		t.Fatal(err)
	}
	assertNormalizedRasters(t, loaded)

	if err = repo.WritePuppetsFile(source); err != nil {
		t.Fatal(err)
	}
	var written config.PuppetsFile
	if err = config.ReadYAML(path, &written); err != nil {
		t.Fatal(err)
	}
	assertNormalizedRasters(t, written)
	assertRasterSize(t, source.Puppets[1].Raster, 64, 32)
}

func assertNormalizedRasters(t *testing.T, registry config.PuppetsFile) {
	t.Helper()
	assertRasterSize(t, registry.Puppets[0].Raster, 10, 10)
	assertRasterSize(t, registry.Puppets[1].Raster, 32, 16)
	fallback := registry.Puppets[2]
	if fallback.Raster.Width != 0 || fallback.Raster.Height != 0 || len(fallback.Raster.Pixels) != 0 ||
		len(fallback.Lines) != 1 || fallback.Lines[0] != "text fallback" {
		t.Fatalf("malformed raster did not preserve text fallback: %+v", fallback)
	}
}

func assertRasterSize(t *testing.T, raster artwork.Raster, width, height int) {
	t.Helper()
	if !raster.Valid() || raster.Width != width || raster.Height != height {
		t.Fatalf("got %dx%d with %d pixels, want %dx%d", raster.Width, raster.Height, len(raster.Pixels), width, height)
	}
}
