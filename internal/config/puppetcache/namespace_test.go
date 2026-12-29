//nolint:testpackage // Exercise private namespace and source protection logic.
package puppetcache

import (
	"crypto/sha256"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"

	"golang.org/x/sys/unix"
)

func TestPuppetCacheNamespaceCanonicalConfigRoot(t *testing.T) {
	root := t.TempDir()
	alias := filepath.Join(t.TempDir(), "alias")
	if err := os.Symlink(root, alias); err != nil {
		t.Fatal(err)
	}
	first, err := puppetCacheNamespace(root)
	if err != nil {
		t.Fatal(err)
	}
	second, err := puppetCacheNamespace(alias)
	if err != nil {
		t.Fatal(err)
	}
	other, err := puppetCacheNamespace(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if first != second || first == other {
		t.Fatalf("unexpected namespace mapping: %q %q %q", first, second, other)
	}
}

func TestCanonicalFuturePathResolvesDanglingAliases(t *testing.T) {
	dir := t.TempDir()
	alias := filepath.Join(dir, "link")
	if err := os.Symlink("missing/slot", alias); err != nil {
		t.Fatal(err)
	}
	got, err := canonicalFuturePath(alias)
	if err != nil {
		t.Fatal(err)
	}
	expected, err := filepath.EvalSymlinks(dir)
	if err != nil {
		t.Fatal(err)
	}
	if got != filepath.Join(expected, "missing", "slot") {
		t.Fatalf("resolved %q", got)
	}
}

func TestOpenCacheNamespaceRejectsSymlinkComponents(t *testing.T) {
	base := t.TempDir()
	outside := t.TempDir()
	if err := os.Symlink(outside, filepath.Join(base, "link")); err != nil {
		t.Fatal(err)
	}
	fd, parent, err := openCacheNamespace(filepath.Join(base, "link", "leaf"), true)
	if err == nil {
		_ = unix.Close(fd)
		_ = unix.Close(parent)
		t.Fatal("followed symlink during namespace creation")
	}
	if _, statErr := os.Stat(filepath.Join(outside, "leaf")); !errors.Is(statErr, os.ErrNotExist) {
		t.Fatalf("outside path modified: %v", statErr)
	}
}

func openTestNamespace(t *testing.T) (string, int, int) {
	t.Helper()
	path := filepath.Join(t.TempDir(), "leaf")
	leaf, parent, err := openCacheNamespace(path, true)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_ = unix.Close(leaf)
		_ = unix.Close(parent)
	})
	return path, leaf, parent
}

func TestCacheNamespaceClaimAndCollisions(t *testing.T) {
	_, leaf, parent := openTestNamespace(t)
	for _, step := range []struct{ create, want bool }{{false, false}, {true, true}, {false, true}} {
		claimed, err := claimCacheNamespace(leaf, parent, step.create)
		if err != nil || claimed != step.want {
			t.Fatalf("claim: create=%t claimed=%t err=%v", step.create, claimed, err)
		}
	}
	for _, name := range []string{"user", puppetCacheClaim} {
		t.Run(name, func(t *testing.T) {
			dir, fd, parentFD := openTestNamespace(t)
			if err := os.WriteFile(filepath.Join(dir, name), []byte("art"), 0600); err != nil {
				t.Fatal(err)
			}
			if claimed, err := claimCacheNamespace(fd, parentFD, false); err == nil || claimed {
				t.Fatal("collision accepted")
			}
		})
	}
}

func TestDisposableCacheSlotCollisions(t *testing.T) {
	for _, scenario := range []string{"symlink", "directory", "hardlink", "regular"} {
		t.Run(scenario, func(t *testing.T) {
			path, leaf, _ := openTestNamespace(t)
			slot := filepath.Join(path, puppetCacheName)
			var err error
			switch scenario {
			case "symlink":
				err = os.Symlink("missing", slot)
			case "directory":
				err = os.Mkdir(slot, 0700)
			case "hardlink":
				other := filepath.Join(t.TempDir(), "art")
				err = os.WriteFile(other, []byte("art"), 0600)
				if err == nil {
					err = os.Link(other, slot)
				}
			case "regular":
				err = os.WriteFile(slot, []byte("old"), 0600)
			}
			if err != nil {
				t.Fatal(err)
			}
			assertSlotInspection(t, leaf, scenario == "regular")
			if _, statErr := os.Lstat(slot); statErr != nil {
				t.Fatalf("collision changed: %v", statErr)
			}
		})
	}
}

func assertSlotInspection(t *testing.T, leaf int, regular bool) {
	t.Helper()
	_, exists, err := inspectDisposableCacheSlot(leaf, puppetCacheName)
	if regular && (err != nil || !exists) {
		t.Fatalf("regular slot rejected: %v", err)
	}
	if !regular && err == nil {
		t.Fatal("collision accepted")
	}
}

func addTestRaster(t *testing.T, cache *Cache) {
	t.Helper()
	if _, err := cache.Raster(testPNG(t, 1)); err != nil {
		t.Fatal(err)
	}
}

func TestDisposableCachePreservesSourceAliases(t *testing.T) {
	for _, slot := range []string{puppetCacheName, puppetCacheStage} {
		t.Run(slot, func(t *testing.T) {
			root := t.TempDir()
			ns := &disposableCacheNamespace{path: filepath.Join(root, "cache")}
			source := filepath.Join(root, "art.png")
			if err := os.Symlink(filepath.Join(ns.path, slot), source); err != nil {
				t.Fatal(err)
			}
			ns.sourcePaths = []string{source}
			cache := newPuppetRasterCache()
			addTestRaster(t, cache)
			if err := ns.publish(cache); err == nil {
				t.Fatal("source alias did not prevent publication")
			}
			if _, err := os.Lstat(filepath.Join(ns.path, slot)); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("slot created: %v", err)
			}
			if _, err := os.Lstat(source); err != nil {
				t.Fatalf("alias changed: %v", err)
			}
		})
	}
}

func TestDisposableCacheInterruptedStages(t *testing.T) {
	for _, stageData := range [][]byte{{}, []byte("partial write")} {
		t.Run(strconv.Itoa(len(stageData)), func(t *testing.T) {
			checkInterruptedStage(t, stageData)
		})
	}
}

func checkInterruptedStage(t *testing.T, stageData []byte) {
	t.Helper()
	ns := &disposableCacheNamespace{path: filepath.Join(t.TempDir(), "cache")}
	cache := newPuppetRasterCache()
	addTestRaster(t, cache)
	if err := ns.publish(cache); err != nil {
		t.Fatal(err)
	}
	snapshot := filepath.Join(ns.path, puppetCacheName)
	before, err := os.Stat(snapshot)
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(ns.path, puppetCacheStage), stageData, 0600); err != nil {
		t.Fatal(err)
	}
	warm, err := ns.load()
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := warm.previous[sha256.Sum256(testPNG(t, 1))]; !ok {
		t.Fatal("snapshot not reusable")
	}
	addTestRaster(t, warm)
	if err = ns.publish(warm); err != nil {
		t.Fatal(err)
	}
	after, err := os.Stat(snapshot)
	if err != nil || !os.SameFile(before, after) {
		t.Fatalf("valid snapshot replaced: %v", err)
	}
	if _, err = os.Lstat(filepath.Join(ns.path, puppetCacheStage)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("stage not cleaned: %v", err)
	}
}

func TestDisposableCacheRebuildsInvalidSnapshots(t *testing.T) {
	for _, data := range [][]byte{[]byte("incompatible"), make([]byte, puppetCacheLimit+1)} {
		t.Run(strconv.Itoa(len(data)), func(t *testing.T) {
			ns := &disposableCacheNamespace{path: filepath.Join(t.TempDir(), "cache")}
			cache := newPuppetRasterCache()
			addTestRaster(t, cache)
			if err := ns.publish(cache); err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(filepath.Join(ns.path, puppetCacheName), data, 0600); err != nil {
				t.Fatal(err)
			}
			rebuilt, err := ns.load()
			if err != nil {
				t.Fatal(err)
			}
			if len(rebuilt.previous) != 0 {
				t.Fatal("invalid snapshot accepted")
			}
			addTestRaster(t, rebuilt)
			if err = ns.publish(rebuilt); err != nil {
				t.Fatal(err)
			}
			warm, err := ns.load()
			if err != nil || len(warm.previous) != 1 {
				t.Fatalf("snapshot not rebuilt: %v", err)
			}
		})
	}
}

func TestChangedSourceDirectoryDefersPublication(t *testing.T) {
	for _, scenario := range []string{"missing", "non-directory"} {
		t.Run(scenario, func(t *testing.T) {
			cache := Open(t.TempDir())
			path := filepath.Join(t.TempDir(), "entry")
			if scenario == "missing" {
				cache.ObserveDirectory(path, os.ErrNotExist)
			} else {
				if err := os.WriteFile(path, []byte("file"), 0600); err != nil {
					t.Fatal(err)
				}
				cache.ObserveDirectory(path, unix.ENOTDIR)
				if err := os.Remove(path); err != nil {
					t.Fatal(err)
				}
			}
			if err := os.Mkdir(path, 0700); err != nil {
				t.Fatal(err)
			}
			assertPublicationDeferred(t, cache)
		})
	}
}

func assertPublicationDeferred(t *testing.T, cache *Cache) {
	t.Helper()
	addTestRaster(t, cache)
	if err := cache.Publish(); err == nil || !strings.Contains(err.Error(), "changed") {
		t.Fatalf("missing deferral: %v", err)
	}
	if _, err := os.Lstat(filepath.Join(cache.namespace.path, puppetCacheName)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("snapshot created: %v", err)
	}
}

func TestUnresolvableLinkChangingToSlotDefersPublication(t *testing.T) {
	for _, tc := range []struct {
		name, file, target string
		cause              error
	}{
		{"loop", "link.png", "link.png", unix.ELOOP},
		{"ignored-loop", ".ignored", ".ignored", unix.ELOOP},
		{"not-directory", "link.png", "regular/child", unix.ENOTDIR},
	} {
		t.Run(tc.name, func(t *testing.T) {
			root, source := t.TempDir(), t.TempDir()
			if err := os.WriteFile(filepath.Join(source, "regular"), []byte("x"), 0600); err != nil {
				t.Fatal(err)
			}
			path := filepath.Join(source, tc.file)
			if err := os.Symlink(tc.target, path); err != nil {
				t.Fatal(err)
			}
			cache := Open(root)
			ns := cache.namespace
			if !recordUnresolvableSymlink(path, ns, tc.cause) {
				t.Fatal("stable failure not recorded")
			}
			ns.sourcePaths = []string{path}
			if err := os.Remove(path); err != nil {
				t.Fatal(err)
			}
			if err := os.Symlink(filepath.Join(ns.path, puppetCacheName), path); err != nil {
				t.Fatal(err)
			}

			assertPublicationDeferred(t, cache)
			if _, err := os.Stat(path); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("source alias became populated: %v", err)
			}
		})
	}
}
