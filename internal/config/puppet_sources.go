package config

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"strconv"
	"strings"
	"syscall"

	"github.com/BlackGiack/kankuro/internal/artwork"
	"github.com/BlackGiack/kankuro/internal/ascii/characters"
	"github.com/BlackGiack/kankuro/internal/config/puppetcache"
	"github.com/clipperhouse/displaywidth"
)

const (
	// Text sources can fill the expanded terminal artwork box.
	maxPuppetLines     = 8
	maxPuppetLineWidth = 16
	maxPuppetLineBytes = 256
)

func (r *FileRepository) ListPuppetSources() ([]string, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.listPuppetSourcesLocked()
}

func (r *FileRepository) listPuppetSourcesLocked() ([]string, error) {
	path := filepath.Join(r.dir, PuppetSourcesFilename)
	f := PuppetSourcesFile{}
	if err := ReadYAML(path, &f); err != nil {
		return nil, err
	}
	if f.SchemaVersion == 0 {
		f.SchemaVersion = SchemaVersion
	}
	if f.Paths == nil {
		f.Paths = []string{}
	}
	return f.Paths, nil
}

func (r *FileRepository) SavePuppetSources(paths []string) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	if paths == nil {
		paths = []string{}
	}
	return r.WritePuppetSourcesFile(PuppetSourcesFile{
		SchemaVersion: SchemaVersion,
		Paths:         paths,
	})
}

// UpdatePuppetSources reads the current puppet sources, applies fn,
// persists the result, and re-syncs the puppet registry - all under one
// lock acquisition. See UpdateSkillSources for why this exists and what a
// *SyncFailedError return means.
func (r *FileRepository) UpdatePuppetSources(fn func([]string) ([]string, error)) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	current, err := r.listPuppetSourcesLocked()
	if err != nil {
		return err
	}
	updated, err := fn(slices.Clone(current))
	if err != nil {
		return err
	}
	if updated == nil {
		updated = []string{}
	}
	if err = r.WritePuppetSourcesFile(PuppetSourcesFile{SchemaVersion: SchemaVersion, Paths: updated}); err != nil {
		return err
	}
	if err = r.syncPuppetsFromSourcesLocked(); err != nil {
		return &SyncFailedError{Err: err}
	}
	return nil
}

func isPuppetCandidate(entry os.DirEntry) bool {
	ext := strings.ToLower(filepath.Ext(entry.Name()))
	return !strings.HasPrefix(entry.Name(), ".") && (ext == ".puppet" || ext == ".png")
}

func (r *FileRepository) WritePuppetSourcesFile(f PuppetSourcesFile) error {
	f.SchemaVersion = SchemaVersion
	return r.WriteAtomic(filepath.Join(r.dir, PuppetSourcesFilename), f)
}

func (r *FileRepository) LoadPuppetsFile() (PuppetsFile, error) {
	path := filepath.Join(r.dir, PuppetsFilename)
	f := PuppetsFile{}
	if err := ReadYAML(path, &f); err != nil {
		return PuppetsFile{}, err
	}
	if f.SchemaVersion == 0 {
		f.SchemaVersion = SchemaVersion
	}
	if f.Puppets == nil {
		f.Puppets = []Puppet{}
	}
	fitPuppetRasters(f.Puppets)
	return f, nil
}

func (r *FileRepository) WritePuppetsFile(f PuppetsFile) error {
	f.SchemaVersion = SchemaVersion
	f.Puppets = slices.Clone(f.Puppets)
	fitPuppetRasters(f.Puppets)
	return r.writeGenerated(filepath.Join(r.dir, PuppetsFilename), f)
}

func fitPuppetRasters(puppets []Puppet) {
	for i := range puppets {
		puppets[i].Raster = puppets[i].Raster.Fit(puppetcache.MaxSide, puppetcache.MaxSide)
	}
}

func (r *FileRepository) ListPuppets() ([]Puppet, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	f, err := r.LoadPuppetsFile()
	if err != nil {
		return nil, err
	}

	builtins := builtinPuppets()
	builtinNames := make(map[string]bool, len(builtins))
	for _, b := range builtins {
		builtinNames[b.Name] = true
	}

	result := make([]Puppet, 0, len(builtins)+len(f.Puppets))
	result = append(result, builtins...)
	for _, p := range f.Puppets {
		if !p.Builtin && !builtinNames[p.Name] {
			result = append(result, p)
		}
	}

	sort.SliceStable(result, func(i, j int) bool {
		if result[i].Builtin != result[j].Builtin {
			return result[i].Builtin
		}
		return result[i].Name < result[j].Name
	})

	return result, nil
}

func (r *FileRepository) SyncPuppetsFromSources() error {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.syncPuppetsFromSourcesLocked()
}

func (r *FileRepository) syncPuppetsFromSourcesLocked() error {
	sources, err := r.listPuppetSourcesLocked()
	if err != nil {
		return err
	}

	cache := puppetcache.Open(r.dir)
	customPuppets, invalidFiles := scanPuppetSources(sources, cache)
	result := writePuppetsWithDedup(r, customPuppets, invalidFiles)
	if result.writeErr != nil {
		return result.writeErr
	}
	cacheErr := cache.Publish()
	warnings := result.warning
	if cacheErr != nil {
		cacheErr = fmt.Errorf("puppet raster cache: %w", cacheErr)
	}
	return errors.Join(warnings, cacheErr)
}

func scanPuppetSources(sources []string, cache *puppetcache.Cache) ([]Puppet, []string) {
	var customPuppets []Puppet
	var invalidFiles []string

	for _, src := range sources {
		expanded, expErr := expandPath(src)
		if expErr != nil {
			invalidFiles = append(invalidFiles, fmt.Sprintf("%s: %v", src, expErr))
			continue
		}
		entries, dirErr := os.ReadDir(expanded)
		cache.ObserveDirectory(expanded, dirErr)
		if dirErr != nil {
			invalidFiles = append(invalidFiles, fmt.Sprintf("%s: %v", src, dirErr))
			continue
		}
		for _, entry := range entries {
			puppet, errStr := readPuppetFile(expanded, entry, cache)
			if errStr != "" {
				invalidFiles = append(invalidFiles, errStr)
				continue
			}
			if puppet != nil {
				customPuppets = append(customPuppets, *puppet)
			}
		}
	}

	return customPuppets, invalidFiles
}

// writePuppetsWithDedup merges custom puppets with builtins, deduplicating
// by name (builtins win), and returns an error describing any skipped files.
type puppetSyncResult struct {
	writeErr error
	warning  error
}

func writePuppetsWithDedup(r *FileRepository, customPuppets []Puppet, invalidFiles []string) puppetSyncResult {
	builtins := builtinPuppets()
	builtinNames := make(map[string]bool, len(builtins))
	for _, b := range builtins {
		builtinNames[b.Name] = true
	}

	// Text entries retain legacy name bindings even when a PNG sorts first.
	preferredText := make(map[string]bool)
	for _, p := range customPuppets {
		if strings.EqualFold(filepath.Ext(p.Source), ".puppet") {
			preferredText[p.Name] = true
		}
	}
	var deduped []Puppet
	customNames := make(map[string]bool)
	for _, p := range customPuppets {
		if builtinNames[p.Name] {
			invalidFiles = append(invalidFiles, fmt.Sprintf("%s: name collides with built-in puppet", p.Name))
			continue
		}
		if customNames[p.Name] || (preferredText[p.Name] && strings.EqualFold(filepath.Ext(p.Source), ".png")) {
			invalidFiles = append(invalidFiles, fmt.Sprintf("%s: duplicate name across sources", p.Name))
			continue
		}
		customNames[p.Name] = true
		deduped = append(deduped, p)
	}

	allPuppets := make([]Puppet, 0, len(builtins)+len(deduped))
	allPuppets = append(allPuppets, deduped...)

	if writeErr := r.WritePuppetsFile(PuppetsFile{Puppets: allPuppets}); writeErr != nil {
		return puppetSyncResult{writeErr: writeErr}
	}

	if len(invalidFiles) > 0 {
		return puppetSyncResult{warning: fmt.Errorf("skipped invalid puppet files: %s", strings.Join(invalidFiles, "; "))}
	}
	return puppetSyncResult{}
}

// readPuppetFile reads a supported puppet file, skipping hidden and unrelated entries.
func readPuppetFile(sourceDir string, entry os.DirEntry, cache *puppetcache.Cache) (*Puppet, string) {
	if entry.IsDir() {
		cache.ObserveEntry(sourceDir, entry, nil, nil)
		return nil, ""
	}
	fullPath := filepath.Join(sourceDir, entry.Name())
	info, statErr := os.Stat(fullPath) //nolint:gosec // Source paths are explicitly configured.
	cache.ObserveEntry(sourceDir, entry, info, statErr)
	if !isPuppetCandidate(entry) {
		return nil, ""
	}
	if statErr != nil {
		return nil, fmt.Sprintf("%s: %v", entry.Name(), statErr)
	}
	if !info.Mode().IsRegular() {
		return nil, fmt.Sprintf("%s: not a regular file", entry.Name())
	}
	f, fileErr := os.OpenFile(fullPath, os.O_RDONLY|syscall.O_NONBLOCK, 0) //nolint:gosec // Source paths are explicitly configured.
	if fileErr != nil {
		return nil, fmt.Sprintf("%s: %v", entry.Name(), fileErr)
	}
	defer f.Close()
	opened, statErr := f.Stat()
	cache.ObserveOpened(opened, statErr)
	if statErr != nil {
		return nil, fmt.Sprintf("%s: %v", entry.Name(), statErr)
	}
	if !opened.Mode().IsRegular() {
		return nil, fmt.Sprintf("%s: not a regular file", entry.Name())
	}

	if strings.EqualFold(filepath.Ext(entry.Name()), ".png") {
		return readPuppetPNG(fullPath, f, cache)
	}
	data, fileErr := io.ReadAll(f)
	if fileErr != nil {
		return nil, fmt.Sprintf("%s: %v", entry.Name(), fileErr)
	}

	text := strings.ReplaceAll(string(data), "\r\n", "\n")
	text = strings.TrimSuffix(text, "\n")
	lines := strings.Split(text, "\n")
	if len(lines) > maxPuppetLines {
		lines = lines[:maxPuppetLines]
	}
	for i, line := range lines {
		lines[i] = truncatePuppetLine(strings.ToValidUTF8(line, "�"), maxPuppetLineWidth)
	}

	stem := strings.TrimSuffix(entry.Name(), filepath.Ext(entry.Name()))
	return &Puppet{
		ID:      puppetIDFromSource(fullPath),
		Name:    stem,
		Source:  fullPath,
		Builtin: false,
		Lines:   lines,
	}, ""
}

func readPuppetPNG(fullPath string, f *os.File, cache *puppetcache.Cache) (*Puppet, string) {
	name := filepath.Base(fullPath)
	data, err := artwork.ReadPNG(f)
	if err != nil {
		// The opened regular descriptor is already recorded, even when its bytes
		// exceed the PNG limit or cannot be read.
		return nil, fmt.Sprintf("%s: %v", name, err)
	}
	raster, err := cache.Raster(data)
	if err != nil {
		return nil, fmt.Sprintf("%s: %v", name, err)
	}
	return &Puppet{
		ID:     puppetIDFromSource(fullPath),
		Name:   strings.TrimSuffix(name, filepath.Ext(name)),
		Source: fullPath,
		Raster: raster,
	}, ""
}

func builtinPuppets() []Puppet {
	defs := characters.BuiltinPuppetLines()
	puppets := make([]Puppet, 0, len(defs))
	for _, d := range defs {
		lines := make([]string, len(d.Lines))
		copy(lines, d.Lines)
		puppets = append(puppets, Puppet{
			ID:      fmt.Sprintf("builtin:%s", d.Name),
			Name:    d.Name,
			Builtin: true,
			Lines:   lines,
		})
	}
	return puppets
}

func puppetIDFromSource(path string) string {
	sum := sha256.Sum256([]byte(path))
	return hex.EncodeToString(sum[:])
}

// truncatePuppetLine normalizes controls and limits complete graphemes by display width and bytes.
func truncatePuppetLine(line string, width int) string {
	eastAsian, _ := strconv.ParseBool(os.Getenv("RUNEWIDTH_EASTASIAN"))
	options := displaywidth.Options{EastAsianWidth: eastAsian}
	normalized := normalizePuppetLine(line)
	graphemes := options.StringGraphemes(normalized)
	var result strings.Builder
	used := 0
	for graphemes.Next() {
		value := graphemes.Value()
		used += graphemes.Width()
		if used > width || result.Len()+len(value) > maxPuppetLineBytes {
			break
		}
		result.WriteString(value)
	}
	return result.String()
}

// Strip escapes and normalize whitespace before graphemes are measured.
func normalizePuppetLine(line string) string {
	graphemes := (displaywidth.Options{ControlSequences: true}).StringGraphemes(line)
	var result strings.Builder
	for graphemes.Next() {
		value := graphemes.Value()
		if value == "\x1b" {
			break
		}
		if strings.HasPrefix(value, "\x1b") {
			continue
		}
		if value == "\t" || value == "\r" || value == "\n" {
			value = " "
		}
		if len(value) == 1 && (value[0] < ' ' || value[0] == 0x7f) {
			continue
		}
		result.WriteString(value)
	}
	return result.String()
}
