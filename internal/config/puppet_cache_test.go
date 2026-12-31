//nolint:testpackage // Internal cache tests exercise complete scenarios and inspect private state.
package config

import (
	"bytes"
	"crypto/sha256"
	"errors"
	"os"
	"path/filepath"
	"reflect"
	"slices"
	"strings"
	"syscall"
	"testing"
	"time"

	"golang.org/x/sys/unix"
)

const puppetCacheName = ".puppet-rasters"

func TestGeneratedRegistryNoopAndModeRepair(t *testing.T) {
	root := t.TempDir()
	repo := cacheRepo(t, root)
	for _, tc := range []struct {
		name string
		sync func() error
	}{{SkillsFilename, repo.SyncSkillsFromSources}, {PuppetsFilename, repo.SyncPuppetsFromSources}} {
		t.Run(tc.name, func(t *testing.T) {
			checkCacheError(t, tc.sync())
			path := filepath.Join(root, tc.name)
			before := cacheFileInfo(t, path)
			checkCacheError(t, tc.sync())
			assertCacheFileUnchanged(t, path, before)
			checkCacheError(t, os.Chmod(path, 0644))
			checkCacheError(t, tc.sync())
			if mode := cacheFileInfo(t, path).Mode().Perm(); mode != 0600 {
				t.Fatalf("mode not repaired: %o", mode)
			}
		})
	}
}

func TestFingerprintTracksSourceUpdateAndNoopResync(t *testing.T) {
	repo := cacheRepo(t, t.TempDir())
	sync := func() {
		t.Helper()
		checkCacheError(t, repo.SyncSkillsFromSources())
		checkCacheError(t, repo.SyncPuppetsFromSources())
	}
	sync()
	before, err := repo.Fingerprint()
	checkCacheError(t, err)
	sync()
	same, err := repo.Fingerprint()
	checkCacheError(t, err)
	if !reflect.DeepEqual(before, same) {
		t.Fatal("no-op fingerprint changed")
	}
	source := t.TempDir()
	checkCacheError(t, os.Mkdir(filepath.Join(source, "new-skill"), 0700))
	checkCacheError(t, repo.UpdateSkillSources(func([]string) ([]string, error) { return []string{source}, nil }))
	after, err := repo.Fingerprint()
	checkCacheError(t, err)
	if reflect.DeepEqual(before, after) {
		t.Fatal("update not detected")
	}
	skills, err := repo.ListSkills()
	if err != nil || len(skills) != 3 {
		t.Fatalf("incomplete inventory: %v", err)
	}
}

// A source can be exchanged for a FIFO between Lstat and open; the opened
// descriptor must be rejected without waiting for a FIFO writer.
func TestOpenPrivateRegularRejectsFIFOReplacementWithoutBlocking(t *testing.T) {
	path := filepath.Join(t.TempDir(), "entry")
	checkCacheError(t, os.WriteFile(path, []byte("old"), 0600))
	info := cacheFileInfo(t, path)
	checkCacheError(t, os.Remove(path))
	checkCacheError(t, syscall.Mkfifo(path, 0600))
	done := make(chan error, 1)
	go func() {
		f, openErr := openPrivateRegular(path, info)
		if f != nil {
			_ = f.Close()
			done <- errors.New("accepted FIFO")
			return
		}
		done <- openErr
	}()
	select {
	case err := <-done:
		if !errors.Is(err, errPrivateFileChanged) {
			t.Fatalf("expected changed file: %v", err)
		}
	case <-time.After(time.Second):
		f, openErr := os.OpenFile(path, os.O_RDWR|syscall.O_NONBLOCK, 0)
		if openErr == nil {
			defer f.Close()
		}
		<-done
		t.Fatal("open blocked on FIFO")
	}
}

func TestPuppetCacheDestinationPreservesSource(t *testing.T) {
	for _, kind := range []string{"directory", "symlink"} {
		t.Run(kind, func(t *testing.T) {
			repo, source, _ := cacheFixture(t)
			destination := filepath.Join(repo.Dir(), puppetCacheName)
			if kind == "directory" {
				checkCacheError(t, os.Mkdir(destination, 0700))
			} else {
				checkCacheError(t, os.Symlink(t.TempDir(), destination))
			}
			before := cacheFileInfo(t, destination)
			checkCacheError(t, repo.SavePuppetSources([]string{destination}))
			checkCacheError(t, repo.SyncPuppetsFromSources())
			assertCacheFileUnchanged(t, destination, before)

			checkCacheError(t, os.WriteFile(filepath.Join(source, "invalid.png"), []byte("invalid"), 0600))
			checkCacheError(t, repo.SavePuppetSources([]string{destination, source}))
			err := repo.SyncPuppetsFromSources()
			assertCacheWarning(t, err, "invalid.png")
			if strings.Contains(err.Error(), "not a directory") || strings.Contains(err.Error(), "no such file") {
				t.Fatalf("source changed: %v", err)
			}
			assertCacheArtwork(t, repo)
			assertCacheFileUnchanged(t, destination, before)
			_, err = os.ReadDir(destination)
			checkCacheError(t, err)
		})
	}
}

func TestPuppetCachePreservesAliasedSourceIdentity(t *testing.T) {
	for _, tc := range []struct {
		name, filename    string
		hardlink, invalid bool
	}{
		{name: "destination-png", filename: puppetCacheName},
		{name: "destination-invalid-png", filename: puppetCacheName, invalid: true},
		{name: "temp-png", filename: "..puppet-rasters.123.tmp"},
		{name: "destination-hardlink", filename: puppetCacheName, hardlink: true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			repo := cacheRepo(t, t.TempDir())
			source := t.TempDir()
			target, alias := filepath.Join(repo.Dir(), tc.filename), filepath.Join(source, "art.png")
			data := cachePNG(t, 2)
			if tc.invalid {
				data = []byte("source artwork")
			}
			checkCacheError(t, os.WriteFile(target, data, 0600))
			if tc.hardlink {
				checkCacheError(t, os.Link(target, alias))
			} else {
				checkCacheError(t, os.Symlink(target, alias))
			}
			before := cacheFileInfo(t, target)
			checkCacheError(t, repo.SavePuppetSources([]string{source}))
			err := repo.SyncPuppetsFromSources()
			if tc.invalid {
				assertCacheWarning(t, err, "art.png")
				if _, found := cachedPuppets(t, repo)["art"]; found {
					t.Fatal("invalid artwork entered the registry")
				}
			} else {
				checkCacheError(t, err)
				assertCacheArtwork(t, repo)
			}
			assertCacheFileUnchanged(t, target, before)
			if !bytes.Equal(cacheBytes(t, alias), data) {
				t.Fatal("source bytes changed")
			}
		})
	}
}

func TestPuppetSourceRemovalPreservesLegacyCacheNamedArtwork(t *testing.T) {
	for _, kind := range []string{"root", "unowned", "tagged"} {
		t.Run(kind, func(t *testing.T) {
			repo := cacheRepo(t, t.TempDir())
			source := t.TempDir()
			dir := repo.Dir()
			if kind != "root" {
				dir = filepath.Join(dir, ".puppet-raster-cache")
				checkCacheError(t, os.Mkdir(dir, 0700))
				checkCacheError(t, os.WriteFile(filepath.Join(dir, ".owner"), []byte("KANKURO-PUPPET-RASTER-CACHE-OWNER-1\n"), 0600))
			}
			checkLegacyArtwork(t, repo, source, dir, kind == "tagged")
		})
	}
}

func checkLegacyArtwork(t *testing.T, repo *FileRepository, source, dir string, tagged bool) {
	t.Helper()
	// Both legacy filenames are user artwork, even with old ownership metadata.
	files := map[string]os.FileInfo{}
	aliases := map[string]string{"art": puppetCacheName, "stage": "..puppet-rasters.0.tmp"}
	for name, filename := range aliases {
		path := filepath.Join(dir, filename)
		data := []byte(name)
		checkCacheError(t, os.WriteFile(path, data, 0600))
		if tagged {
			sum := sha256.Sum256(data)
			tag := append([]byte("KANKURO-PUPPET-RASTER-FILE-2:"), sum[:]...)
			err := unix.Setxattr(path, "user.kankuro.puppet-raster-cache", tag, 0)
			if !errors.Is(err, unix.ENOTSUP) {
				checkCacheError(t, err)
			}
		}
		files[name] = cacheFileInfo(t, path)
		checkCacheError(t, os.Symlink(path, filepath.Join(source, name+".puppet")))
	}
	checkCacheError(t, repo.SyncPuppetsFromSources())
	for _, paths := range [][]string{{source}, nil, {source}} {
		checkCacheError(t, repo.UpdatePuppetSources(func([]string) ([]string, error) { return paths, nil }))
		saved, err := repo.ListPuppetSources()
		if err != nil || !slices.Equal(saved, paths) {
			t.Fatalf("source list: %v %v", saved, err)
		}
		puppets := cachedPuppets(t, repo)
		for name, filename := range aliases {
			assertCacheFileUnchanged(t, filepath.Join(dir, filename), files[name])
			if string(cacheBytes(t, filepath.Join(source, name+".puppet"))) != name {
				t.Fatal("artwork bytes changed")
			}
			if _, found := puppets[name]; found != (len(paths) != 0) {
				t.Fatalf("artwork %s present=%t", name, found)
			}
		}
	}
}
