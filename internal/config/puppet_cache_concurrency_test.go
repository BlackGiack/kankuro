//nolint:gocognit,testpackage // Internal cache tests exercise complete scenarios and inspect private state.
package config

import (
	"image"
	"image/color"
	"image/png"
	"os"
	"path/filepath"
	"sync"
	"testing"
)

func TestPlanConcurrentCacheReaders(t *testing.T) {
	repo, err := NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	roots := []string{t.TempDir(), t.TempDir()}
	img := image.NewNRGBA(image.Rect(0, 0, 40, 40))
	for y := range 40 {
		for x := range 40 {
			img.SetNRGBA(x, y, color.NRGBA{B: 171, A: 255})
		}
	}
	for _, root := range roots {
		for _, name := range []string{"first.png", "second.png"} {
			file, createErr := os.Create(filepath.Join(root, name))
			if createErr != nil {
				t.Fatal(createErr)
			}
			if err := png.Encode(file, img); err != nil {
				t.Fatal(err)
			}
			if err := file.Close(); err != nil {
				t.Fatal(err)
			}
		}
	}
	skills := []string{t.TempDir(), t.TempDir()}
	for _, root := range skills {
		if err = os.Mkdir(filepath.Join(root, "custom"), 0o700); err != nil {
			t.Fatal(err)
		}
	}
	update := func(i int) {
		if err := repo.UpdatePuppetSources(func([]string) ([]string, error) { return []string{roots[i]}, nil }); err != nil {
			t.Error(err)
		}
		if err := repo.UpdateSkillSources(func([]string) ([]string, error) { return []string{skills[i]}, nil }); err != nil {
			t.Error(err)
		}
	}
	update(0)
	var wg sync.WaitGroup
	start := make(chan struct{})
	wg.Go(func() {
		<-start
		for i := range 12 {
			update(i % 2)
		}
	})
	for range 4 {
		wg.Go(func() {
			<-start
			for range 12 {
				if _, err := repo.Fingerprint(); err != nil {
					t.Error(err)
				}
				list, listErr := repo.ListPuppets()
				if listErr != nil {
					t.Error(listErr)
					return
				}
				seen := 0
				source := ""
				for _, puppet := range list {
					if puppet.Builtin {
						continue
					}
					dir := filepath.Dir(puppet.Source)
					if seen > 0 && source != dir {
						t.Error("mixed puppet registry", list)
						return
					}
					source = dir
					seen++
					if puppet.Raster.Pixels[0] != 0x0000abff {
						t.Error("unexpected raster pixel", puppet.Raster.Pixels[0])
						return
					}
					puppet.Raster.Pixels[0] = 0
				}
				if seen != 2 {
					t.Error("incomplete puppet registry", list)
					return
				}
				if list, err := repo.ListSkills(); err != nil || len(list) != 3 {
					t.Error(list, err)
					return
				}
			}
		})
	}
	close(start)
	wg.Wait()
}
