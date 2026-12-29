package puppetcache

import (
	"errors"
	"os"
	"path/filepath"
	"syscall"
)

// ObserveDirectory records the expanded path and the outcome of enumeration.
// Known missing directories and stable non-directories can be rechecked.
func (c *Cache) ObserveDirectory(path string, readErr error) {
	ns := c.namespace
	if ns == nil {
		return
	}
	resolved, err := canonicalFuturePath(path)
	if err != nil {
		c.uncertain = true
	} else {
		ns.sourceDirs = append(ns.sourceDirs, path)
		if resolved == ns.path {
			ns.sourceConflict = errors.New("puppet source exposes disposable cache slots")
		}
	}
	switch {
	case readErr == nil:
	case errors.Is(readErr, os.ErrNotExist):
		ns.missingSourceDirs = append(ns.missingSourceDirs, path)
	case errors.Is(readErr, syscall.ENOTDIR) && recordNonDirectorySource(path, ns):
	default:
		c.uncertain = true
	}
}

// ObserveEntry records the path even when the scanner filters out the entry.
// The caller supplies the same stat result it uses for source selection.
func (c *Cache) ObserveEntry(dir string, entry os.DirEntry, info os.FileInfo, statErr error) {
	if c.namespace == nil {
		return
	}
	path := filepath.Join(dir, entry.Name())
	c.namespace.sourcePaths = append(c.namespace.sourcePaths, path)
	if statErr != nil {
		if !isMissingSymlink(dir, entry, statErr) && !recordUnresolvableSymlink(path, c.namespace, statErr) {
			c.uncertain = true
		}
		return
	}
	if info != nil && info.Mode().IsRegular() {
		c.namespace.sourceIdentities = append(c.namespace.sourceIdentities, info)
	}
}

// ObserveOpened protects the file actually opened, even if its path changed.
func (c *Cache) ObserveOpened(info os.FileInfo, err error) {
	if c.namespace == nil {
		return
	}
	if err != nil || !info.Mode().IsRegular() {
		c.uncertain = true
		return
	}
	c.namespace.sourceIdentities = append(c.namespace.sourceIdentities, info)
}

func recordNonDirectorySource(path string, namespace *disposableCacheNamespace) bool {
	info, err := os.Stat(path)
	if err != nil || info.IsDir() {
		return false
	}
	namespace.nonDirectorySources = append(namespace.nonDirectorySources, sourceIdentity{path: path, info: info})
	return true
}

// A stable symlink that currently fails with ELOOP or ENOTDIR cannot resolve
// to a cache slot. Recheck both the link identity and failure before mutation.
func recordUnresolvableSymlink(path string, namespace *disposableCacheNamespace, cause error) bool {
	switch {
	case errors.Is(cause, syscall.ELOOP):
		cause = syscall.ELOOP
	case errors.Is(cause, syscall.ENOTDIR):
		cause = syscall.ENOTDIR
	default:
		return false
	}
	info, err := os.Lstat(path)
	if err != nil || info.Mode()&os.ModeSymlink == 0 {
		return false
	}
	if _, err = os.Stat(path); !errors.Is(err, cause) {
		return false
	}
	after, err := os.Lstat(path)
	if err != nil || !os.SameFile(info, after) {
		return false
	}
	failed := sourceFailure{path: path, info: info, cause: cause}
	namespace.unresolvableSources = append(namespace.unresolvableSources, failed)
	return true
}

// A symlink that still exists but points nowhere has no current
// regular-file identity to protect. Other stat failures remain uncertain.
func isMissingSymlink(dir string, entry os.DirEntry, statErr error) bool {
	if !errors.Is(statErr, os.ErrNotExist) {
		return false
	}
	before, err := entry.Info()
	if err != nil || before.Mode()&os.ModeSymlink == 0 {
		return false
	}
	after, err := os.Lstat(filepath.Join(dir, entry.Name()))
	return err == nil && after.Mode()&os.ModeSymlink != 0 && os.SameFile(before, after)
}
