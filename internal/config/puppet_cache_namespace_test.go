//nolint:testpackage // Repository scenarios exercise private cache paths.
package config

import (
	"bytes"
	"crypto/sha256"
	"errors"
	"fmt"
	"image"
	"image/png"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"testing"

	"golang.org/x/sys/unix"
)

const puppetCacheLocalDir = ".kankuro-puppet-rasters-v2"
const puppetCacheStage = ".puppet-rasters.tmp"
const puppetCacheClaim = ".kankuro-puppet-cache-v1"

func checkCacheError(t *testing.T, err error) {
	t.Helper()
	if err != nil {
		t.Fatal(err)
	}
}

func cacheRepo(t *testing.T, root string) *FileRepository {
	t.Helper()
	repo, err := NewFileRepository(root)
	checkCacheError(t, err)
	return repo
}

func cachePNG(t *testing.T, width int) []byte {
	t.Helper()
	var data bytes.Buffer
	checkCacheError(t, png.Encode(&data, image.NewNRGBA(image.Rect(0, 0, width, 2))))
	return data.Bytes()
}

func cacheFixture(t *testing.T) (*FileRepository, string, string) {
	t.Helper()
	repo := cacheRepo(t, t.TempDir())
	source := t.TempDir()
	checkCacheError(t, os.WriteFile(filepath.Join(source, "art.png"), cachePNG(t, 2), 0600))
	checkCacheError(t, repo.SavePuppetSources([]string{source}))
	leaf, err := filepath.EvalSymlinks(repo.Dir())
	checkCacheError(t, err)
	return repo, source, filepath.Join(leaf, puppetCacheLocalDir)
}

func assertCacheWarning(t *testing.T, err error, fragments ...string) {
	t.Helper()
	for _, fragment := range fragments {
		if err == nil || !strings.Contains(err.Error(), fragment) {
			t.Fatalf("expected warning containing %q, got %v", fragment, err)
		}
	}
}

func assertCachePathMissing(t *testing.T, path string) {
	t.Helper()
	if _, err := os.Lstat(path); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expected %s to be absent: %v", path, err)
	}
}

func cacheFileInfo(t *testing.T, path string) os.FileInfo {
	t.Helper()
	info, err := os.Lstat(path)
	checkCacheError(t, err)
	return info
}

func assertCacheFileUnchanged(t *testing.T, path string, before os.FileInfo) {
	t.Helper()
	after := cacheFileInfo(t, path)
	if !os.SameFile(before, after) || before.Mode() != after.Mode() || !before.ModTime().Equal(after.ModTime()) {
		t.Fatalf("%s changed: before %v, after %v", path, before, after)
	}
}

func cacheBytes(t *testing.T, path string) []byte {
	t.Helper()
	data, err := os.ReadFile(path)
	checkCacheError(t, err)
	return data
}

func assertCachedPNG(t *testing.T, snapshot, source string) {
	t.Helper()
	key := sha256.Sum256(cacheBytes(t, source))
	if !bytes.Contains(cacheBytes(t, snapshot), key[:]) {
		t.Fatalf("%s lacks digest for %s", snapshot, source)
	}
}

func cachedPuppets(t *testing.T, repo *FileRepository) map[string]Puppet {
	t.Helper()
	puppets, err := repo.ListPuppets()
	checkCacheError(t, err)
	byName := make(map[string]Puppet, len(puppets))
	for _, puppet := range puppets {
		byName[puppet.Name] = puppet
	}
	return byName
}

func assertCacheArtwork(t *testing.T, repo *FileRepository) {
	t.Helper()
	if !cachedPuppets(t, repo)["art"].Raster.Valid() {
		t.Fatal("registry omitted valid artwork")
	}
}

func TestSourceSaveIndependentOfUnavailableCacheProtection(t *testing.T) {
	for _, scenario := range []string{"missing", "malformed", "inaccessible-cache"} {
		t.Run(scenario, func(t *testing.T) {
			repo, source, leaf := cacheFixture(t)
			sources := filepath.Join(repo.Dir(), PuppetSourcesFilename)
			blocked := leaf
			if scenario == "inaccessible-cache" {
				checkCacheError(t, repo.SyncPuppetsFromSources())
				blocked = filepath.Join(leaf, puppetCacheName)
				checkCacheError(t, os.Chmod(leaf, 0500))
				t.Cleanup(func() { checkCacheError(t, os.Chmod(leaf, 0700)) })
			} else {
				checkCacheError(t, os.WriteFile(leaf, []byte("occupied"), 0600))
			}
			if scenario == "missing" {
				checkCacheError(t, os.Remove(sources))
			} else {
				checkCacheError(t, os.WriteFile(sources, []byte("paths: ["), 0600))
			}
			before := cacheFileInfo(t, blocked)
			data := cacheBytes(t, blocked)
			checkCacheError(t, repo.SavePuppetSources([]string{source}))
			paths, err := repo.ListPuppetSources()
			if err != nil || len(paths) != 1 || paths[0] != source {
				t.Fatalf("sources: %v, %v", paths, err)
			}
			assertCacheWarning(t, repo.SyncPuppetsFromSources(), "puppet raster cache")
			assertCacheArtwork(t, repo)
			assertCacheFileUnchanged(t, blocked, before)
			if !bytes.Equal(cacheBytes(t, blocked), data) {
				t.Fatal("blocked cache path changed")
			}
		})
	}
}

func TestCacheRecoveryAcrossProcesses(t *testing.T) {
	if root := os.Getenv("KANKURO_RECOVERY_TEST_ROOT"); root != "" {
		checkCacheError(t, cacheRepo(t, root).SyncPuppetsFromSources())
		return
	}
	repo, source, leaf := cacheFixture(t)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	registry := filepath.Join(repo.Dir(), PuppetsFilename)
	original := cacheFileInfo(t, registry)
	contents := cacheBytes(t, registry)
	restart := func() {
		t.Helper()
		cmd := exec.Command(os.Args[0], "-test.run=^TestCacheRecoveryAcrossProcesses$")
		cmd.Env = append(os.Environ(), "KANKURO_RECOVERY_TEST_ROOT="+repo.Dir())
		if output, err := cmd.CombinedOutput(); err != nil {
			t.Fatalf("fresh process: %v: %s", err, output)
		}
	}
	// Exceed the old eight-slot limit, then verify recovery and reuse after restart.
	for range 16 {
		checkCacheError(t, os.WriteFile(snapshot, []byte("x"), 0600))
		checkCacheError(t, repo.SyncPuppetsFromSources())
		assertCachedPNG(t, snapshot, filepath.Join(source, "art.png"))
		entries, err := os.ReadDir(leaf)
		if err != nil || len(entries) != 2 {
			t.Fatalf("unbounded cache entries: %d %v", len(entries), err)
		}
	}
	checkCacheError(t, os.WriteFile(snapshot, []byte("x"), 0600))
	restart()
	assertCachedPNG(t, snapshot, filepath.Join(source, "art.png"))
	warm := cacheFileInfo(t, snapshot)
	restart()
	assertCacheFileUnchanged(t, snapshot, warm)
	assertCacheFileUnchanged(t, registry, original)
	if !bytes.Equal(cacheBytes(t, registry), contents) {
		t.Fatal("registry changed")
	}
}

func TestInvalidSourcesDoNotBlockValidCache(t *testing.T) {
	for _, tc := range []struct{ name, target string }{
		{"broken.png", "missing"}, {"loop.png", "loop.png"}, {"loop.puppet", "loop.puppet"},
		{"bad.png", "art.png/child"}, {"bad.puppet", "art.png/child"},
		{".ignored", ".ignored"}, {".hidden", "art.png/child"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			repo, source, leaf := cacheFixture(t)
			checkCacheError(t, os.Symlink(tc.target, filepath.Join(source, tc.name)))
			var warnings []string
			if !strings.HasPrefix(tc.name, ".") {
				warnings = append(warnings, tc.name)
			}
			assertWarmCache(t, repo, source, leaf, warnings...)
		})
	}
}

func assertWarmCache(t *testing.T, repo *FileRepository, source, leaf string, warnings ...string) {
	t.Helper()
	snapshot := filepath.Join(leaf, puppetCacheName)
	var before os.FileInfo
	for run := range 2 {
		err := cacheRepo(t, repo.Dir()).SyncPuppetsFromSources()
		if len(warnings) == 0 {
			checkCacheError(t, err)
		} else {
			assertCacheWarning(t, err, warnings...)
			if strings.Contains(err.Error(), "puppet raster cache") {
				t.Fatalf("unexpected cache warning: %v", err)
			}
		}
		assertCachedPNG(t, snapshot, filepath.Join(source, "art.png"))
		if run == 0 {
			before = cacheFileInfo(t, snapshot)
		} else {
			assertCacheFileUnchanged(t, snapshot, before)
		}
	}
}

func TestKnownMissingAndUnreadableSourcesDoNotBlockCache(t *testing.T) {
	if os.Geteuid() == 0 {
		t.Skip("requires an unprivileged user")
	}
	repo, source, leaf := cacheFixture(t)
	unreadable := filepath.Join(source, "unreadable.png")
	checkCacheError(t, os.WriteFile(unreadable, cachePNG(t, 2), 0000))
	missing := filepath.Join(t.TempDir(), "missing")
	checkCacheError(t, repo.SavePuppetSources([]string{source, missing}))
	assertWarmCache(t, repo, source, leaf, "unreadable.png", missing)
	if _, found := cachedPuppets(t, repo)["unreadable"]; found {
		t.Fatal("served unreadable artwork from cache")
	}
}

func TestInvalidSourceRootsPreserveValidCache(t *testing.T) {
	for _, scenario := range []string{"non-directory", "loop", "undefined"} {
		t.Run(scenario, func(t *testing.T) {
			repo, source, leaf := cacheFixture(t)
			optional := filepath.Join(t.TempDir(), "optional")
			checkCacheError(t, os.Mkdir(optional, 0700))
			path := optional
			if scenario == "undefined" {
				const variable = "KANKURO_CACHE_OPTIONAL_TEST"
				t.Setenv(variable, optional)
				path = "$" + variable
			}
			checkCacheError(t, repo.SavePuppetSources([]string{source, path}))
			checkCacheError(t, repo.SyncPuppetsFromSources())
			before := cacheFileInfo(t, filepath.Join(leaf, puppetCacheName))
			checkCacheError(t, os.Remove(optional))
			switch scenario {
			case "non-directory":
				checkCacheError(t, os.WriteFile(optional, []byte("file"), 0600))
			case "loop":
				checkCacheError(t, os.Symlink("optional", optional))
			case "undefined":
				checkCacheError(t, os.Unsetenv(strings.TrimPrefix(path, "$")))
			}
			if scenario == "loop" {
				assertCacheWarning(t, repo.SyncPuppetsFromSources(), path, "cache update deferred")
				assertCacheArtwork(t, repo)
			} else {
				assertWarmCache(t, repo, source, leaf, path)
			}
			assertCacheFileUnchanged(t, filepath.Join(leaf, puppetCacheName), before)
		})
	}
}

func TestUndefinedSourcePublishesFreshAndEditedArtwork(t *testing.T) {
	repo, source, leaf := cacheFixture(t)
	const variable = "KANKURO_CACHE_UNDEFINED_PUBLICATION_TEST"
	t.Setenv(variable, "unused")
	checkCacheError(t, os.Unsetenv(variable))
	checkCacheError(t, repo.SavePuppetSources([]string{source, "$" + variable}))
	assertWarmCache(t, repo, source, leaf, variable)
	checkCacheError(t, os.WriteFile(filepath.Join(source, "art.png"), cachePNG(t, 3), 0600))
	assertWarmCache(t, repo, source, leaf, variable)
}

func TestReservedSlotCollisionsLeaveRegistryUsable(t *testing.T) {
	for _, name := range []string{puppetCacheName, puppetCacheStage} {
		t.Run(name, func(t *testing.T) {
			repo, _, leaf := cacheFixture(t)
			checkCacheError(t, os.MkdirAll(filepath.Join(leaf, puppetCacheClaim), 0700))
			collision := filepath.Join(leaf, name)
			checkCacheError(t, os.Symlink("missing", collision))
			unrelated := filepath.Join(leaf, "user-art")
			checkCacheError(t, os.WriteFile(unrelated, []byte("user"), 0600))
			assertCacheWarning(t, repo.SyncPuppetsFromSources(), "puppet raster cache")
			if link, err := os.Readlink(collision); err != nil || link != "missing" {
				t.Fatalf("collision changed: %q %v", link, err)
			}
			if string(cacheBytes(t, unrelated)) != "user" {
				t.Fatal("unrelated file changed")
			}
			assertCacheArtwork(t, repo)
		})
	}
}

func TestExposedCacheSlotPreservesSourceAndRegistry(t *testing.T) {
	repo, source, leaf := cacheFixture(t)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	before := cacheFileInfo(t, snapshot)
	contents := cacheBytes(t, snapshot)
	checkCacheError(t, os.Symlink(snapshot, filepath.Join(source, "slot.puppet")))
	assertCacheWarning(t, repo.SyncPuppetsFromSources(), "puppet raster cache")
	assertCacheFileUnchanged(t, snapshot, before)
	if !bytes.Equal(cacheBytes(t, snapshot), contents) {
		t.Fatal("source bytes changed")
	}
	assertCacheArtwork(t, repo)
	if _, ok := cachedPuppets(t, repo)["slot"]; !ok {
		t.Fatal("registry omitted alias")
	}
}

func TestDanglingSourceThroughSymlinkDotDotDoesNotCreateArtwork(t *testing.T) {
	for _, slot := range []string{puppetCacheName, puppetCacheStage} {
		t.Run(slot, func(t *testing.T) {
			repo, source, leaf := cacheFixture(t)
			parent := filepath.Dir(leaf)
			link := filepath.Join(t.TempDir(), "link")
			checkCacheError(t, os.Symlink(parent, link))
			target := link + "/../" + filepath.Base(parent) + "/" + filepath.Base(leaf) + "/" + slot
			alias := filepath.Join(source, "alias.puppet")
			checkCacheError(t, os.Symlink(target, alias))
			for range 2 {
				assertCacheWarning(t, repo.SyncPuppetsFromSources(), "alias.puppet")
				assertCachePathMissing(t, filepath.Join(leaf, slot))
				if _, err := os.Stat(alias); !errors.Is(err, os.ErrNotExist) {
					t.Fatalf("alias became artwork: %v", err)
				}
				if _, ok := cachedPuppets(t, repo)["alias"]; ok {
					t.Fatal("dangling alias entered registry")
				}
			}
		})
	}
}

func TestCacheLeafSourceAllowsReadsButBlocksMutations(t *testing.T) {
	repo, source, leaf := cacheFixture(t)
	alias := filepath.Join(t.TempDir(), "alias")
	checkCacheError(t, os.Symlink(leaf, alias))
	expose := func() {
		t.Helper()
		checkCacheError(t, repo.SavePuppetSources([]string{source, alias}))
		assertCacheWarning(t, cacheRepo(t, repo.Dir()).SyncPuppetsFromSources(), "puppet source exposes disposable cache slots")
	}
	expose()
	assertCachePathMissing(t, leaf)

	checkCacheError(t, repo.SavePuppetSources([]string{source}))
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	before := cacheFileInfo(t, snapshot)
	stage := filepath.Join(leaf, puppetCacheStage)
	checkCacheError(t, os.WriteFile(stage, []byte("preserve stage"), 0600))
	expose()
	assertCacheFileUnchanged(t, snapshot, before)
	assertCachedPNG(t, snapshot, filepath.Join(source, "art.png"))
	if string(cacheBytes(t, stage)) != "preserve stage" {
		t.Fatal("stage changed")
	}
	assertCacheArtwork(t, repo)
}

func TestUnreadableReservedFilesRecover(t *testing.T) {
	if os.Geteuid() == 0 {
		t.Skip("requires an unprivileged user")
	}
	repo, source, leaf := cacheFixture(t)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	checkCacheError(t, os.Chmod(snapshot, 0000))
	checkCacheError(t, repo.SyncPuppetsFromSources())
	assertCachedPNG(t, snapshot, filepath.Join(source, "art.png"))
	before := cacheFileInfo(t, snapshot)
	stage := filepath.Join(leaf, puppetCacheStage)
	checkCacheError(t, os.WriteFile(stage, []byte("partial"), 0000))
	checkCacheError(t, repo.SyncPuppetsFromSources())
	assertCachePathMissing(t, stage)
	assertCacheFileUnchanged(t, snapshot, before)
}

func TestUnclaimedRestrictedLeafIsNotRepaired(t *testing.T) {
	if os.Geteuid() == 0 {
		t.Skip("requires an unprivileged user")
	}
	repo, _, leaf := cacheFixture(t)
	checkCacheError(t, os.Mkdir(leaf, 0300))
	t.Cleanup(func() { checkCacheError(t, os.Chmod(leaf, 0700)) })
	before := cacheFileInfo(t, leaf)
	assertCacheWarning(t, repo.SyncPuppetsFromSources(), "puppet raster cache")
	assertCacheFileUnchanged(t, leaf, before)
	assertCacheArtwork(t, repo)
}

func sharedCachePath(t *testing.T) string {
	t.Helper()
	home := t.TempDir()
	t.Setenv("XDG_CACHE_HOME", home)
	if runtime.GOOS == "darwin" {
		t.Setenv("HOME", home)
	}
	userCache, err := os.UserCacheDir()
	checkCacheError(t, err)
	return filepath.Join(userCache, "kankuro", "puppet-rasters")
}

func TestLocalCacheLifecycleWithPersistentRoots(t *testing.T) {
	shared := sharedCachePath(t)
	repo, source, leaf := cacheFixture(t)
	assertCachePathMissing(t, leaf)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	before := cacheFileInfo(t, snapshot)
	for range 24 {
		root := t.TempDir()
		other := cacheRepo(t, root)
		checkCacheError(t, other.SavePuppetSources([]string{source}))
		checkCacheError(t, other.SyncPuppetsFromSources())
		temporary := filepath.Join(root, puppetCacheLocalDir)
		assertCachedPNG(t, filepath.Join(temporary, puppetCacheName), filepath.Join(source, "art.png"))
		checkCacheError(t, os.WriteFile(filepath.Join(temporary, puppetCacheStage), []byte("interrupted"), 0600))
		checkCacheError(t, os.RemoveAll(root))
		assertCachePathMissing(t, temporary)
	}
	checkCacheError(t, repo.SyncPuppetsFromSources())
	assertCacheFileUnchanged(t, snapshot, before)
	assertCachePathMissing(t, shared)
}

func TestOldSharedCacheArtworkSurvivesUnrelatedSyncs(t *testing.T) {
	shared := sharedCachePath(t)
	reader := cacheRepo(t, t.TempDir())
	source := t.TempDir()
	checkCacheError(t, reader.SavePuppetSources([]string{source}))
	other, _, _ := cacheFixture(t)
	for i, marker := range []string{"root-link", "no-link", "unrelated"} {
		dir := filepath.Join(shared, strings.Repeat(string(rune('a'+i)), sha256.Size*2))
		claim := filepath.Join(dir, puppetCacheClaim)
		checkCacheError(t, os.MkdirAll(claim, 0700))
		if marker == "root-link" {
			checkCacheError(t, os.Symlink(reader.Dir(), filepath.Join(claim, ".root")))
		}
		if marker == "unrelated" {
			checkCacheError(t, os.WriteFile(filepath.Join(dir, "user"), []byte("keep"), 0600))
		}
		for j, slot := range []string{puppetCacheName, puppetCacheStage} {
			name := fmt.Sprintf("legacy-%d-%d", i, j)
			target := filepath.Join(dir, slot)
			alias := filepath.Join(source, name+".puppet")
			checkCacheError(t, os.WriteFile(target, []byte(name), 0600))
			checkCacheError(t, os.Symlink(target, alias))
			before, link := cacheFileInfo(t, target), cacheFileInfo(t, alias)
			checkCacheError(t, other.SyncPuppetsFromSources())
			checkCacheError(t, reader.SyncPuppetsFromSources())
			assertCacheFileUnchanged(t, target, before)
			assertCacheFileUnchanged(t, alias, link)
			art := cachedPuppets(t, reader)[name]
			if len(art.Lines) != 1 || art.Lines[0] != name {
				t.Fatalf("legacy artwork %s missing from registry", name)
			}
		}
	}
	assertCachePathMissing(t, filepath.Join(reader.Dir(), puppetCacheLocalDir))
	if string(cacheBytes(t, filepath.Join(shared, strings.Repeat("c", sha256.Size*2), "user"))) != "keep" {
		t.Fatal("unrelated data changed")
	}
}

func TestEmptySyncDoesNotCreateLocalCache(t *testing.T) {
	repo := cacheRepo(t, t.TempDir())
	checkCacheError(t, repo.SyncPuppetsFromSources())
	assertCachePathMissing(t, filepath.Join(repo.Dir(), puppetCacheLocalDir))
}

func TestUncleanConfigRootCannotMutateOtherRepository(t *testing.T) {
	base := t.TempDir()
	repo := cacheRepo(t, filepath.Join(base, "other", "cfg"))
	source := t.TempDir()
	checkCacheError(t, os.WriteFile(filepath.Join(source, "art.png"), cachePNG(t, 2), 0600))
	checkCacheError(t, repo.SavePuppetSources([]string{source}))
	leaf := filepath.Join(repo.Dir(), puppetCacheLocalDir)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	sub := filepath.Join(base, "other", "sub")
	checkCacheError(t, os.Mkdir(sub, 0700))
	link := filepath.Join(base, "link")
	checkCacheError(t, os.Symlink(sub, link))
	checkCacheError(t, cacheRepo(t, filepath.Join(base, "cfg")).SavePuppetSources(nil))
	other := cacheRepo(t, link+"/../cfg")
	before := cacheFileInfo(t, snapshot)
	checkCacheError(t, other.SyncPuppetsFromSources())
	assertCacheFileUnchanged(t, snapshot, before)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	assertCacheFileUnchanged(t, snapshot, before)

	checkCacheError(t, os.WriteFile(snapshot, []byte("unique art\n"), 0600))
	alias := filepath.Join(source, "alias.puppet")
	checkCacheError(t, os.Symlink(snapshot, alias))
	assertCacheWarning(t, repo.SyncPuppetsFromSources(), "puppet raster cache")
	before = cacheFileInfo(t, snapshot)
	checkCacheError(t, other.SyncPuppetsFromSources())
	assertCacheFileUnchanged(t, snapshot, before)
	art := cachedPuppets(t, repo)["alias"]
	if string(cacheBytes(t, alias)) != "unique art\n" || len(art.Lines) != 1 || art.Lines[0] != "unique art" {
		t.Fatal("other repository artwork lost")
	}
}

func TestRestrictiveUmaskCacheReuse(t *testing.T) {
	if root := os.Getenv("KANKURO_UMASK_TEST_ROOT"); root != "" {
		if testing.CoverMode() != "" {
			// Go needs owner read permission on its coverage files and directory after the child test returns.
			defer unix.Umask(0o077)
		}
		err := cacheRepo(t, root).SyncPuppetsFromSources()
		unsupported := runtime.GOOS != "linux" || errors.Is(err, unix.EOPNOTSUPP) || errors.Is(err, unix.ENOSYS)
		if err != nil && unsupported && os.Getenv("KANKURO_UMASK_FRESH") == "1" {
			assertCacheWarning(t, err, "puppet raster cache")
			fmt.Fprintln(os.Stdout, "CACHE_INIT_WARNING:", err)
			return
		}
		checkCacheError(t, err)
		return
	}
	if os.Geteuid() == 0 {
		t.Skip("requires an unprivileged user")
	}
	for _, scenario := range []string{"rebuild", "fresh-leaf"} {
		t.Run(scenario, func(t *testing.T) {
			checkRestrictiveUmask(t, scenario == "fresh-leaf")
		})
	}
}

func checkRestrictiveUmask(t *testing.T, fresh bool) {
	t.Helper()
	repo, _, leaf := cacheFixture(t)
	checkCacheError(t, repo.SyncPuppetsFromSources())
	snapshot := filepath.Join(leaf, puppetCacheName)
	if fresh {
		checkCacheError(t, os.RemoveAll(leaf))
	} else {
		checkCacheError(t, os.Remove(snapshot))
	}
	if !syncWithRestrictiveUmask(t, repo.Dir(), fresh) {
		if _, err := os.Lstat(leaf); err == nil {
			checkCacheError(t, os.Chmod(leaf, 0700))
		}
		assertCachePathMissing(t, snapshot)
		return
	}
	before := cacheFileInfo(t, snapshot)
	if !syncWithRestrictiveUmask(t, repo.Dir(), false) {
		t.Fatal("warm sync failed")
	}
	assertCacheFileUnchanged(t, snapshot, before)
	for _, name := range []string{leaf, filepath.Join(leaf, puppetCacheClaim)} {
		if mode := cacheFileInfo(t, name).Mode().Perm(); mode != 0700 {
			t.Fatalf("directory mode: %o", mode)
		}
	}
	if before.Mode().Perm() != 0600 {
		t.Fatalf("snapshot mode: %o", before.Mode().Perm())
	}
}

func syncWithRestrictiveUmask(t *testing.T, root string, fresh bool) bool {
	t.Helper()
	cmd := exec.Command("sh", "-c", "umask 400; exec \"$@\"", "sh", os.Args[0], "-test.run=^TestRestrictiveUmaskCacheReuse$")
	cmd.Env = append(os.Environ(), "KANKURO_UMASK_TEST_ROOT="+root)
	if fresh {
		cmd.Env = append(cmd.Env, "KANKURO_UMASK_FRESH=1")
	}
	output, err := cmd.CombinedOutput()
	if err != nil {
		t.Fatalf("fresh process: %v: %s", err, output)
	}
	return !bytes.Contains(output, []byte("CACHE_INIT_WARNING:"))
}
