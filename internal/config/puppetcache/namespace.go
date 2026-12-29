package puppetcache

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"syscall"

	"golang.org/x/sys/unix"
)

// This claim identifies the application-controlled disposable namespace, not
// the contents of individual files in the legacy config-root cache.
const puppetCacheClaim = ".kankuro-puppet-cache-v1"
const privateCacheFileMode = 0600
const privateCacheDirectoryMode = 0700
const maxCacheSymlinks = 40

// canonicalFuturePath resolves existing symlinks, including a symlink whose
// final target does not yet exist. It does not create any path components.
//
//nolint:gocognit // Resolve symlinks and dot components in filesystem order.
func canonicalFuturePath(path string) (string, error) {
	if !filepath.IsAbs(path) {
		workingDir, err := os.Getwd()
		if err != nil {
			return "", err
		}
		path = workingDir + string(filepath.Separator) + path
	}
	pending := strings.Split(path, string(filepath.Separator))
	resolved := string(filepath.Separator)
	missingDepth, followed := 0, 0
	for len(pending) > 0 {
		component := pending[0]
		pending = pending[1:]
		switch component {
		case "", ".":
			continue
		case "..":
			resolved = filepath.Dir(resolved)
			if missingDepth > 0 {
				missingDepth--
			}
			continue
		}
		next := filepath.Join(resolved, component)
		if missingDepth > 0 {
			resolved = next
			missingDepth++
			continue
		}
		info, err := os.Lstat(next)
		if errors.Is(err, os.ErrNotExist) {
			resolved = next
			missingDepth = 1
			continue
		}
		if err != nil {
			return "", err
		}
		if info.Mode()&os.ModeSymlink == 0 {
			if len(pending) > 0 && !info.IsDir() {
				return "", syscall.ENOTDIR
			}
			resolved = next
			continue
		}
		followed++
		if followed > maxCacheSymlinks {
			return "", errors.New("too many symlinks in cache path")
		}
		target, err := os.Readlink(next)
		if err != nil {
			return "", err
		}
		if filepath.IsAbs(target) {
			resolved = string(filepath.Separator)
		}
		pending = append(strings.Split(target, string(filepath.Separator)), pending...)
	}
	return resolved, nil
}

// The claimed local namespace belongs to this config root and is removed with it.
const puppetCacheLocalDir = ".kankuro-puppet-rasters-v2"

func puppetCacheNamespace(configRoot string) (string, error) {
	// Registry and lock paths use filepath.Join, which cleans the spelling
	// before the filesystem follows symlinks. Resolve the same effective root.
	effectiveRoot, err := filepath.Abs(configRoot)
	if err != nil {
		return "", err
	}
	canonicalRoot, err := filepath.EvalSymlinks(effectiveRoot)
	if err != nil {
		return "", fmt.Errorf("resolve config root: %w", err)
	}
	return filepath.Join(canonicalRoot, puppetCacheLocalDir), nil
}

// openCacheNamespace walks each canonical component without following symlinks.
// A successful call holds the leaf and its parent open against path replacement.
func openCacheNamespace(path string, create bool) (int, int, error) {
	if !filepath.IsAbs(path) {
		return -1, -1, errors.New("cache namespace must be absolute")
	}
	fd, err := unix.Open(string(filepath.Separator), unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC, 0)
	if err != nil {
		return -1, -1, err
	}
	parts := strings.Split(strings.TrimPrefix(filepath.Clean(path), string(filepath.Separator)), string(filepath.Separator))
	for index, part := range parts {
		if part == "" || part == "." || part == ".." {
			_ = unix.Close(fd)
			return -1, -1, errors.New("invalid cache namespace component")
		}
		next, openErr := unix.Openat(fd, part, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC|unix.O_NOFOLLOW, 0)
		if errors.Is(openErr, unix.ENOENT) && create {
			mkdirErr := unix.Mkdirat(fd, part, privateCacheDirectoryMode)
			switch {
			case mkdirErr == nil:
				next, openErr = openNewPrivateCacheDirectory(fd, part)
			case errors.Is(mkdirErr, unix.EEXIST):
				next, openErr = unix.Openat(fd, part, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC|unix.O_NOFOLLOW, 0)
			default:
				_ = unix.Close(fd)
				return -1, -1, mkdirErr
			}
		}
		if openErr != nil {
			_ = unix.Close(fd)
			return -1, -1, openErr
		}
		if index == len(parts)-1 {
			return next, fd, nil
		}
		_ = unix.Close(fd)
		fd = next
	}
	_ = unix.Close(fd)
	return -1, -1, errors.New("invalid cache namespace")
}

// claimCacheNamespace verifies the private leaf and its exclusive marker. A
// new or empty leaf may be claimed; nonempty unclaimed directories are never
// adopted. The caller owns both descriptors and closes them after use.
//
//nolint:funlen,gocognit,nestif // Initialization must distinguish collisions and interrupted claims.
func claimCacheNamespace(leaf, parent int, create bool) (bool, error) {
	var info unix.Stat_t
	if err := unix.Fstat(leaf, &info); err != nil {
		return false, err
	}
	if info.Mode&unix.S_IFMT != unix.S_IFDIR || info.Mode&07777 != privateCacheDirectoryMode || int64(info.Uid) != int64(os.Geteuid()) {
		return false, errors.New("cache namespace is not an owned private directory")
	}
	marker, err := unix.Openat(leaf, puppetCacheClaim, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC|unix.O_NOFOLLOW, 0)
	if errors.Is(err, unix.ENOENT) {
		dup, dupErr := unix.Openat(leaf, ".", unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC, 0)
		if dupErr != nil {
			return false, dupErr
		}
		f := os.NewFile(uintptr(dup), "cache directory")
		entries, readErr := f.ReadDir(-1)
		closeErr := f.Close()
		if readErr != nil {
			return false, readErr
		}
		if closeErr != nil {
			return false, closeErr
		}
		if len(entries) != 0 {
			return false, errors.New("unclaimed cache namespace is not empty")
		}
		if !create {
			return false, nil
		}
		if err = unix.Mkdirat(leaf, puppetCacheClaim, privateCacheDirectoryMode); err != nil {
			return false, err
		}
		marker, err = openNewPrivateCacheDirectory(leaf, puppetCacheClaim)
		if err != nil {
			return false, err
		}
		if err = unix.Fsync(leaf); err != nil {
			_ = unix.Close(marker)
			return false, err
		}
		if err = unix.Fsync(parent); err != nil {
			_ = unix.Close(marker)
			return false, err
		}
	}
	if err != nil {
		return false, fmt.Errorf("invalid cache ownership marker: %w", err)
	}
	defer unix.Close(marker)
	if err = unix.Fstat(marker, &info); err != nil {
		return false, err
	}
	if info.Mode&unix.S_IFMT != unix.S_IFDIR || info.Mode&07777 != privateCacheDirectoryMode || int64(info.Uid) != int64(os.Geteuid()) {
		return false, errors.New("invalid cache ownership marker")
	}
	dup, err := unix.Openat(marker, ".", unix.O_RDONLY|unix.O_DIRECTORY|unix.O_CLOEXEC, 0)
	if err != nil {
		return false, err
	}
	f := os.NewFile(uintptr(dup), "cache ownership marker")
	entries, readErr := f.ReadDir(-1)
	closeErr := f.Close()
	if readErr != nil {
		return false, readErr
	}
	if closeErr != nil {
		return false, closeErr
	}
	if len(entries) != 0 {
		return false, errors.New("invalid cache ownership marker contents")
	}
	return true, nil
}

const puppetCacheStage = ".puppet-rasters.tmp"

// A claimed namespace reserves only these two names. Non-regular, multiply
// linked or foreign-owned entries are collisions and must remain untouched.
func inspectDisposableCacheSlot(dir int, name string) (unix.Stat_t, bool, error) {
	var before unix.Stat_t
	err := unix.Fstatat(dir, name, &before, unix.AT_SYMLINK_NOFOLLOW)
	if errors.Is(err, unix.ENOENT) {
		return before, false, nil
	}
	if err != nil {
		return before, false, err
	}
	if before.Mode&unix.S_IFMT != unix.S_IFREG || int64(before.Uid) != int64(os.Geteuid()) || before.Nlink != 1 {
		return before, false, fmt.Errorf("cache slot %s is a collision", name)
	}
	return before, true, nil
}

func sameDisposableCacheSlot(dir int, name string, expected unix.Stat_t, exists bool) error {
	actual, actualExists, err := inspectDisposableCacheSlot(dir, name)
	if err != nil {
		return err
	}
	if actualExists != exists || (exists && (actual.Dev != expected.Dev || actual.Ino != expected.Ino)) {
		return fmt.Errorf("cache slot %s changed during publication", name)
	}
	return nil
}

// A namespace is reopened for each read and publication, holding descriptors
// during the operation so path swaps cannot redirect mutation elsewhere.
type sourceIdentity struct {
	path string
	info os.FileInfo
}

type sourceFailure struct {
	path  string
	info  os.FileInfo
	cause error
}

type disposableCacheNamespace struct {
	path                string
	sourceConflict      error
	sourceDirs          []string
	missingSourceDirs   []string
	nonDirectorySources []sourceIdentity
	unresolvableSources []sourceFailure
	sourcePaths         []string
	sourceIdentities    []os.FileInfo
	loadedSnapshot      unix.Stat_t
	hasLoadedSnapshot   bool
}

func (ns *disposableCacheNamespace) open(create bool) (int, int, bool, error) {
	leaf, parent, err := openCacheNamespace(ns.path, create)
	if errors.Is(err, unix.ENOENT) {
		return -1, -1, false, nil
	}
	if err != nil {
		return -1, -1, false, err
	}
	claimed, err := claimCacheNamespace(leaf, parent, create)
	if err != nil || !claimed {
		_ = unix.Close(leaf)
		_ = unix.Close(parent)
		return -1, -1, false, err
	}
	return leaf, parent, true, nil
}

//nolint:cyclop,funlen,gocognit,gocyclo // Check both reserved slots and all observed source identities.
func (ns *disposableCacheNamespace) checkSources(leaf int) error {
	var opened, current unix.Stat_t
	if err := unix.Fstat(leaf, &opened); err != nil {
		return err
	}
	if err := unix.Stat(ns.path, &current); err != nil {
		return err
	}
	if opened.Dev != current.Dev || opened.Ino != current.Ino {
		return errors.New("cache namespace moved during publication")
	}
	resolvedLeaf, err := canonicalFuturePath(ns.path)
	if err != nil {
		return err
	}
	if resolvedLeaf != ns.path {
		return errors.New("cache namespace path changed during publication")
	}
	var snapshot, stage unix.Stat_t
	var snapshotExists, stageExists bool
	if snapshot, snapshotExists, err = inspectDisposableCacheSlot(leaf, puppetCacheName); err != nil {
		return err
	}
	if stage, stageExists, err = inspectDisposableCacheSlot(leaf, puppetCacheStage); err != nil {
		return err
	}
	for _, identity := range ns.sourceIdentities {
		stat, ok := identity.Sys().(*syscall.Stat_t)
		if !ok {
			return errors.New("puppet source identity is unavailable")
		}
		if (snapshotExists && uint64(stat.Dev) == uint64(snapshot.Dev) && stat.Ino == snapshot.Ino) || //nolint:unconvert // Device ID types differ by platform.
			(stageExists && uint64(stat.Dev) == uint64(stage.Dev) && stat.Ino == stage.Ino) { //nolint:unconvert // Device ID types differ by platform.
			return errors.New("observed puppet source aliases disposable cache slot")
		}
	}
	for _, source := range ns.nonDirectorySources {
		info, statErr := os.Stat(source.path)
		if statErr != nil || info.IsDir() || !os.SameFile(source.info, info) {
			return fmt.Errorf("non-directory puppet source changed during scan: %s", source.path)
		}
	}
	unresolvable := make(map[string]bool, len(ns.unresolvableSources))
	for _, source := range ns.unresolvableSources {
		info, statErr := os.Lstat(source.path)
		if statErr != nil || info.Mode()&os.ModeSymlink == 0 || !os.SameFile(source.info, info) {
			return fmt.Errorf("ignored symlink changed during scan: %s", source.path)
		}
		if _, statErr = os.Stat(source.path); !errors.Is(statErr, source.cause) {
			return fmt.Errorf("unresolvable symlink changed during scan: %s", source.path)
		}
		unresolvable[source.path] = true
	}
	for _, dir := range ns.missingSourceDirs {
		if _, statErr := os.Stat(dir); !errors.Is(statErr, os.ErrNotExist) {
			return fmt.Errorf("missing puppet source changed during scan: %s", dir)
		}
	}
	for _, dir := range ns.sourceDirs {
		resolved, resolveErr := canonicalFuturePath(dir)
		if resolveErr != nil {
			return resolveErr
		}
		if resolved == ns.path {
			return errors.New("puppet source exposes disposable cache slots")
		}
	}
	for _, path := range ns.sourcePaths {
		if unresolvable[path] {
			continue
		}
		resolved, resolveErr := canonicalFuturePath(path)
		if resolveErr != nil {
			return fmt.Errorf("resolve puppet source %s: %w", path, resolveErr)
		}
		if resolved == filepath.Join(ns.path, puppetCacheName) || resolved == filepath.Join(ns.path, puppetCacheStage) {
			return fmt.Errorf("puppet source %s refers to disposable cache slot", path)
		}
		var st unix.Stat_t
		statErr := unix.Stat(path, &st)
		if errors.Is(statErr, unix.ENOENT) {
			continue
		}
		if statErr != nil {
			return statErr
		}
		if (snapshotExists && st.Dev == snapshot.Dev && st.Ino == snapshot.Ino) ||
			(stageExists && st.Dev == stage.Dev && st.Ino == stage.Ino) {
			return fmt.Errorf("puppet source %s aliases disposable cache slot", path)
		}
	}
	return nil
}

func (ns *disposableCacheNamespace) load() (*Cache, error) {
	cache := newPuppetRasterCache()
	leaf, parent, exists, err := ns.open(false)
	if err != nil || !exists {
		return cache, err
	}
	defer unix.Close(leaf)
	defer unix.Close(parent)
	before, exists, err := inspectDisposableCacheSlot(leaf, puppetCacheName)
	if err != nil || !exists {
		return cache, err
	}
	fd, err := unix.Openat(leaf, puppetCacheName, unix.O_RDONLY|unix.O_NONBLOCK|unix.O_CLOEXEC|unix.O_NOFOLLOW, 0)
	if errors.Is(err, unix.EACCES) || errors.Is(err, unix.EPERM) {
		// The reserved file can still be replaced using the writable directory.
		return cache, nil
	}
	if err != nil {
		return cache, err
	}
	f := os.NewFile(uintptr(fd), puppetCacheName)
	defer f.Close()
	var opened unix.Stat_t
	if statErr := unix.Fstat(fd, &opened); statErr != nil {
		return cache, statErr
	}
	if opened.Dev != before.Dev || opened.Ino != before.Ino || opened.Mode&unix.S_IFMT != unix.S_IFREG ||
		int64(opened.Uid) != int64(os.Geteuid()) || opened.Nlink != 1 {
		return cache, errors.New("snapshot changed while opening")
	}
	data, err := io.ReadAll(io.LimitReader(f, puppetCacheLimit+1))
	if err != nil {
		return cache, err
	}
	cache.previous = parsePuppetCache(data)
	if len(cache.previous) != 0 {
		cache.snapshot = data
		ns.loadedSnapshot = opened
		ns.hasLoadedSnapshot = true
	}
	return cache, nil
}

// publish requires an already complete source scan. The guard is repeated just
// before mutation to detect a newly exposed alias or changed reserved entry.
//
//nolint:cyclop,funlen,gocognit,gocyclo,nestif // Keep all guarded publication steps in their required order.
func (ns *disposableCacheNamespace) publish(c *Cache) error {
	if ns.sourceConflict != nil {
		return ns.sourceConflict
	}
	leaf, parent, exists, err := ns.open(len(c.current) != 0)
	if err != nil || !exists {
		return err
	}
	defer unix.Close(leaf)
	defer unix.Close(parent)
	if err = ns.checkSources(leaf); err != nil {
		return err
	}
	stage, stageExists, err := inspectDisposableCacheSlot(leaf, puppetCacheStage)
	if err != nil {
		return err
	}
	if stageExists {
		if err = ns.checkSources(leaf); err != nil {
			return err
		}
		if err = sameDisposableCacheSlot(leaf, puppetCacheStage, stage, true); err != nil {
			return err
		}
		if err = unix.Unlinkat(leaf, puppetCacheStage, 0); err != nil {
			return err
		}
	}
	snapshot, snapshotExists, err := inspectDisposableCacheSlot(leaf, puppetCacheName)
	if err != nil {
		return err
	}
	if len(c.current) == 0 {
		if snapshotExists {
			if err = ns.checkSources(leaf); err != nil {
				return err
			}
			if err = sameDisposableCacheSlot(leaf, puppetCacheName, snapshot, true); err != nil {
				return err
			}
			if err = unix.Unlinkat(leaf, puppetCacheName, 0); err != nil {
				return err
			}
			return unix.Fsync(leaf)
		}
		return nil
	}
	data := encodePuppetCache(c.current, c.size)
	if bytes.Equal(data, c.snapshot) && snapshotExists && ns.hasLoadedSnapshot &&
		snapshot.Dev == ns.loadedSnapshot.Dev && snapshot.Ino == ns.loadedSnapshot.Ino {
		if err = sameDisposableCacheSlot(leaf, puppetCacheName, snapshot, true); err != nil {
			return err
		}
		fd, openErr := unix.Openat(leaf, puppetCacheName, unix.O_RDONLY|unix.O_NONBLOCK|unix.O_CLOEXEC|unix.O_NOFOLLOW, 0)
		if openErr != nil {
			return openErr
		}
		f := os.NewFile(uintptr(fd), puppetCacheName)
		current, readErr := io.ReadAll(io.LimitReader(f, puppetCacheLimit+1))
		closeErr := f.Close()
		if readErr != nil {
			return readErr
		}
		if closeErr != nil {
			return closeErr
		}
		if bytes.Equal(current, data) {
			return nil
		}
	}
	fd, err := unix.Openat(
		leaf, puppetCacheStage, unix.O_WRONLY|unix.O_CREAT|unix.O_EXCL|unix.O_CLOEXEC|unix.O_NOFOLLOW, privateCacheFileMode,
	)
	if err != nil {
		return err
	}
	f := os.NewFile(uintptr(fd), puppetCacheStage)
	if err = f.Chmod(privateCacheFileMode); err != nil {
		_ = f.Close()
		return fmt.Errorf("chmod cache stage: %w", err)
	}
	if _, err = f.Write(data); err == nil {
		err = f.Sync()
	}
	if closeErr := f.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		return err
	}
	stage, stageExists, err = inspectDisposableCacheSlot(leaf, puppetCacheStage)
	if err != nil || !stageExists {
		return errors.Join(err, errors.New("staging file disappeared"))
	}
	if err = ns.checkSources(leaf); err != nil {
		return err
	}
	if err = sameDisposableCacheSlot(leaf, puppetCacheStage, stage, true); err != nil {
		return err
	}
	if err = sameDisposableCacheSlot(leaf, puppetCacheName, snapshot, snapshotExists); err != nil {
		return err
	}
	if err = unix.Renameat(leaf, puppetCacheStage, leaf, puppetCacheName); err != nil {
		return err
	}
	return unix.Fsync(leaf)
}
