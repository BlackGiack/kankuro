//nolint:testpackage // Validate the private snapshot format and admission limits.
package puppetcache

import (
	"bytes"
	"crypto/sha256"
	"image"
	"image/png"
	"os"
	"path/filepath"
	"testing"

	"github.com/BlackGiack/kankuro/internal/artwork"
	"golang.org/x/sys/unix"
)

func testPNG(t *testing.T, side int) []byte {
	t.Helper()
	var data bytes.Buffer
	if err := png.Encode(&data, image.NewNRGBA(image.Rect(0, 0, side, side))); err != nil {
		t.Fatal(err)
	}
	return data.Bytes()
}

func TestPuppetCacheRejectsInvalidRecords(t *testing.T) {
	key := sha256.Sum256([]byte("source"))
	valid := encodePuppetCache(map[rasterKey]artwork.Raster{key: {Width: 1, Height: 1, Pixels: []uint32{1}}}, 64)
	for _, tc := range []struct {
		name  string
		alter func([]byte) []byte
	}{
		{"checksum", func(data []byte) []byte { data[len(data)-1] ^= 1; return data }},
		{"shape", func(data []byte) []byte {
			data[len(cacheHeader())+sha256.Size] = 0
			sum := sha256.Sum256(data[:len(data)-sha256.Size])
			copy(data[len(data)-sha256.Size:], sum[:])
			return data
		}},
		{"version", func(data []byte) []byte { data[0] ^= 1; return data }},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if got := parsePuppetCache(tc.alter(bytes.Clone(valid))); len(got) != 0 {
				t.Fatal("invalid snapshot accepted")
			}
		})
	}
}

func TestPuppetCacheDuplicateRecordsAndLimit(t *testing.T) {
	key := sha256.Sum256([]byte("source"))
	valid := encodePuppetCache(map[rasterKey]artwork.Raster{key: {Width: 1, Height: 1, Pixels: []uint32{1}}}, 64)
	body := valid[:len(valid)-sha256.Size]
	doubled := append(bytes.Clone(body), body[len(cacheHeader()):]...)
	sum := sha256.Sum256(doubled)
	doubled = append(doubled, sum[:]...)
	if len(parsePuppetCache(doubled)) != 0 || len(parsePuppetCache(make([]byte, puppetCacheLimit+1))) != 0 {
		t.Fatal("invalid cache accepted")
	}
	pngData := testPNG(t, 1)
	cache := newPuppetRasterCache()
	for i := range puppetCacheEntries + 2 {
		data := append(bytes.Clone(pngData), byte(i), byte(i>>8))
		if _, err := cache.Raster(data); err != nil {
			t.Fatal(err)
		}
	}
	if len(cache.current) != puppetCacheEntries {
		t.Fatalf("admitted %d entries", len(cache.current))
	}
	largePNG := testPNG(t, MaxSide)
	bounded := newPuppetRasterCache()
	for i := range puppetCacheEntries {
		data := append(bytes.Clone(largePNG), byte(i), byte(i>>8))
		if _, err := bounded.Raster(data); err != nil {
			t.Fatal(err)
		}
	}
	if bounded.size > puppetCacheLimit || len(bounded.current) >= puppetCacheEntries {
		t.Fatalf("byte limit not enforced: size=%d entries=%d", bounded.size, len(bounded.current))
	}
	if len(encodePuppetCache(bounded.current, bounded.size)) > puppetCacheLimit {
		t.Fatal("encoded cache exceeds limit")
	}
}

func TestIgnoredMissingSymlinkRequiresConfirmedMissingTarget(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "notes.backup")
	if err := os.Symlink(filepath.Join(dir, "missing"), path); err != nil {
		t.Fatal(err)
	}
	entries, err := os.ReadDir(dir)
	if err != nil || len(entries) != 1 {
		t.Fatalf("read entries: %v", err)
	}
	if !isMissingSymlink(dir, entries[0], os.ErrNotExist) {
		t.Fatal("dangling symlink not recognized")
	}
	if isMissingSymlink(dir, entries[0], unix.EACCES) {
		t.Fatal("permission failure treated as definitively missing")
	}
	if err = os.Remove(path); err != nil {
		t.Fatal(err)
	}
	if isMissingSymlink(dir, entries[0], os.ErrNotExist) {
		t.Fatal("disappeared entry treated as a stable dangling symlink")
	}
}
