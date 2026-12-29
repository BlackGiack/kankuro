package config

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"syscall"
	"time"

	"github.com/google/uuid"
	"gopkg.in/yaml.v3"

	"github.com/BlackGiack/kankuro/internal/fsutil"
)

// configFileMode is the permission mode for every config file this package writes.
const configFileMode = 0o600

// EnsureYAML creates a file with default content if it does not already exist.
func (r *FileRepository) EnsureYAML(path string, data any) error {
	if _, err := os.Stat(path); err == nil {
		return nil
	} else if !errors.Is(err, os.ErrNotExist) {
		return err
	}
	return r.WriteAtomic(path, data)
}

// ReadYAML loads and unmarshals a YAML document into out.
func ReadYAML(path string, out any) error {
	data, err := os.ReadFile(path) //nolint:gosec // Path belongs to the configured repository.
	if err != nil {
		return fmt.Errorf("read %s: %w", filepath.Base(path), err)
	}
	if err = yaml.Unmarshal(data, out); err != nil {
		return fmt.Errorf("parse %s: %w", filepath.Base(path), err)
	}
	return nil
}

// WriteAtomic marshals data to YAML and persists it crash-safely; see
// [fsutil.WriteFileAtomic] for the guarantees.
func (r *FileRepository) WriteAtomic(path string, data any) error {
	raw, err := yaml.Marshal(data)
	if err != nil {
		return fmt.Errorf("marshal %s: %w", filepath.Base(path), err)
	}

	return fsutil.WriteFileAtomic(path, raw, configFileMode)
}

// writeGenerated avoids replacing a private generated file with identical bytes.
func (r *FileRepository) writeGenerated(path string, data any) error {
	raw, err := yaml.Marshal(data)
	if err != nil {
		return fmt.Errorf("marshal %s: %w", filepath.Base(path), err)
	}
	if identicalPrivateFile(path, raw) {
		return nil
	}
	return fsutil.WriteFileAtomic(path, raw, configFileMode)
}

func identicalPrivateFile(path string, raw []byte) bool {
	info, err := os.Lstat(path) //nolint:gosec // Path belongs to the configured repository.
	if err != nil || !info.Mode().IsRegular() || info.Mode() != configFileMode || info.Size() != int64(len(raw)) {
		return false
	}
	f, err := openPrivateRegular(path, info)
	if err != nil || f == nil {
		return false
	}
	defer f.Close()
	old, err := io.ReadAll(io.LimitReader(f, int64(len(raw))+1))
	return err == nil && bytes.Equal(old, raw)
}

var errPrivateFileChanged = errors.New("private file changed during open")

// openPrivateRegular checks the opened object as well as the earlier path stat.
// A nonblocking open prevents a replacement FIFO from stalling the caller.
func openPrivateRegular(path string, expected os.FileInfo) (*os.File, error) {
	f, err := os.OpenFile(path, os.O_RDONLY|syscall.O_NONBLOCK, 0) //nolint:gosec // Path belongs to the configured repository.
	if err != nil {
		return nil, err
	}
	opened, err := f.Stat()
	if err != nil {
		_ = f.Close()
		return nil, err
	}
	if !os.SameFile(expected, opened) || !opened.Mode().IsRegular() || opened.Mode() != configFileMode {
		_ = f.Close()
		return nil, errPrivateFileChanged
	}
	return f, nil
}

// FileStamp is a cheap, content-agnostic marker of a file's on-disk state:
// its modification time and size. Two stamps that compare equal mean "very
// likely unchanged" - see Fingerprint's doc for the residual mtime-precision
// caveat this accepts instead of hashing file contents.
type FileStamp struct {
	ModTime time.Time
	Size    int64
}

// registryFiles centralizes registry and source-definition files covered by Fingerprint.
func registryFiles() []string {
	return []string{
		DashboardsFilename,
		CardTombstonesFilename,
		DashboardTombstonesFilename,
		IDCardsFilename,
		SkillsFilename,
		PersonasFilename,
		MCPsFilename,
		WorkspacesFilename,
		PuppetsFilename,
		SkillsSourcesFilename,
		PersonaSourcesFilename,
		WorkspaceSourcesFilename,
		PuppetSourcesFilename,
	}
}

// Fingerprint stats registry and source-definition files and returns a
// mtime+size marker for each, keyed by filename. It never opens or parses a
// file - just one [os.Stat] per registry, so a caller can decide whether a
// refresh is worth doing without paying for the read+unmarshal+sort it might
// skip.
//
// Two Fingerprints comparing equal (see FileStamp) is a "probably unchanged"
// signal, not a guarantee: mtime granularity is 1s on some filesystems, so a
// write landing in the same second as the previous stat can be missed. That
// residual is accepted - every in-app mutation already calls Fingerprint
// itself and sets the resulting baseline directly (see
// coordinator.refreshDataSeeded), so a same-second write there is reflected
// immediately regardless of the stat; only out-of-band hand-edits actually
// depend on a later tick's stat noticing the change, and picking those up a
// tick late is fine.
//
// A missing registry file (EnsureFiles only runs at startup, so a user can
// hand-delete one while the app is running) records a stable zero FileStamp
// rather than failing the whole call: an error here used to return a nil
// stamps map, which never compares equal to anything, silently disabling
// this optimization - every registry got re-read on every tick, for the rest
// of the session, with no signal that it had happened. A zero stamp compares
// equal to itself tick to tick and differs from a real stat the moment the
// file reappears. Any other stat failure (e.g. a permissions error) is still
// returned as a real error.
func (r *FileRepository) Fingerprint() (map[string]FileStamp, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	files := registryFiles()
	stamps := make(map[string]FileStamp, len(files))
	for _, name := range files {
		info, err := os.Stat(filepath.Join(r.dir, name))
		if err != nil {
			if errors.Is(err, os.ErrNotExist) {
				stamps[name] = FileStamp{}
				continue
			}
			return nil, fmt.Errorf("stat %s: %w", name, err)
		}
		stamps[name] = FileStamp{ModTime: info.ModTime(), Size: info.Size()}
	}
	return stamps, nil
}

// UpsertInSlice adds or updates an item in a slice.
// getID and setID functions provide ID access.
func UpsertInSlice[T any](
	items []T,
	item T,
	getID func(T) string,
	setID func(*T, string),
) ([]T, T) {
	if getID(item) == "" {
		setID(&item, uuid.NewString())
	}
	for i := range items {
		if getID(items[i]) == getID(item) {
			items[i] = item
			return items, item
		}
	}
	return append(items, item), item
}
