package puppetcache

import (
	"bytes"
	"crypto/sha256"
	"encoding/binary"
	"errors"
	"fmt"
	"runtime"
	"sort"

	"github.com/BlackGiack/kankuro/internal/artwork"
)

// MaxSide bounds the dimensions of a stored puppet raster.
const MaxSide = 32

const puppetCacheName = ".puppet-rasters"
const puppetCacheLimit = 8 << 20
const puppetCacheEntries = 2048
const rasterDimensionBytes = 2

type rasterKey = [sha256.Size]byte

// Cache holds raster data and source observations for a single repository sync.
type Cache struct {
	loadErr   error
	namespace *disposableCacheNamespace
	uncertain bool
	snapshot  []byte
	previous  map[rasterKey]artwork.Raster
	seen      map[rasterKey]artwork.Raster
	current   map[rasterKey]artwork.Raster
	size      int
}

// Open returns a usable cache even when persistent storage is unavailable.
// Publish reports any storage error after the registry has been written.
func Open(root string) *Cache {
	path, err := puppetCacheNamespace(root)
	if err != nil {
		c := newPuppetRasterCache()
		c.loadErr = err
		return c
	}
	ns := &disposableCacheNamespace{path: path}
	c, err := ns.load()
	c.namespace = ns
	c.loadErr = err
	return c
}

// Publish updates the snapshot only when the observed sources permit mutation.
func (c *Cache) Publish() error {
	err := c.loadErr
	if c.uncertain {
		err = errors.Join(err, errors.New("source identity could not be inspected; cache update deferred"))
	}
	if c.namespace == nil {
		return err
	}
	if c.namespace.sourceConflict != nil {
		return errors.Join(err, c.namespace.sourceConflict)
	}
	if c.uncertain {
		return err
	}
	return errors.Join(err, c.namespace.publish(c))
}

func cacheHeader() []byte {
	return []byte(fmt.Sprintf(
		"KANKURO-PUPPET-CACHE-1\x00%s\x00%s\x00%d\x00",
		artwork.CacheRevision, runtime.Version(), MaxSide,
	))
}

func newPuppetRasterCache() *Cache {
	return &Cache{
		previous: make(map[rasterKey]artwork.Raster),
		seen:     make(map[rasterKey]artwork.Raster),
		current:  make(map[rasterKey]artwork.Raster),
		size:     len(cacheHeader()) + sha256.Size,
	}
}

func parsePuppetCache(data []byte) map[rasterKey]artwork.Raster {
	header := cacheHeader()
	if len(data) > puppetCacheLimit || len(data) < len(header)+sha256.Size || !bytes.HasPrefix(data, header) {
		return nil
	}
	body := data[:len(data)-sha256.Size]
	sum := sha256.Sum256(body)
	if !bytes.Equal(sum[:], data[len(body):]) {
		return nil
	}
	entries := make(map[rasterKey]artwork.Raster)
	rest := body[len(header):]
	for len(rest) > 0 {
		if len(rest) < sha256.Size+rasterDimensionBytes || len(entries) >= puppetCacheEntries {
			return nil
		}
		var key rasterKey
		copy(key[:], rest[:sha256.Size])
		w, h := int(rest[sha256.Size]), int(rest[sha256.Size+1])
		rest = rest[sha256.Size+rasterDimensionBytes:]
		if w < 1 || h < 1 || w > MaxSide || h > MaxSide || len(rest) < w*h*4 {
			return nil
		}
		if _, exists := entries[key]; exists {
			return nil
		}
		pixels := make([]uint32, w*h)
		for i := range pixels {
			pixels[i] = binary.LittleEndian.Uint32(rest[i*4:])
		}
		rest = rest[w*h*4:]
		entries[key] = artwork.Raster{Width: w, Height: h, Pixels: pixels}
	}
	return entries
}

// Raster reuses a digest hit or decodes the same bytes on a miss.
func (c *Cache) Raster(data []byte) (artwork.Raster, error) {
	key := sha256.Sum256(data)
	if raster, ok := c.seen[key]; ok {
		return raster, nil
	}
	raster, ok := c.previous[key]
	if !ok {
		var err error
		raster, err = artwork.DecodePNG(data, MaxSide, MaxSide)
		if err != nil {
			return artwork.Raster{}, err
		}
	}
	c.seen[key] = raster
	size := sha256.Size + rasterDimensionBytes + len(raster.Pixels)*binary.Size(uint32(0))
	if len(c.current) < puppetCacheEntries && c.size+size <= puppetCacheLimit {
		c.current[key] = raster
		c.size += size
	}
	return raster, nil
}

func encodePuppetCache(current map[rasterKey]artwork.Raster, size int) []byte {
	keys := make([]rasterKey, 0, len(current))
	for key := range current {
		keys = append(keys, key)
	}
	sort.Slice(keys, func(i, j int) bool { return bytes.Compare(keys[i][:], keys[j][:]) < 0 })
	data := make([]byte, 0, size)
	data = append(data, cacheHeader()...)
	for _, key := range keys {
		raster := current[key]
		data = append(data, key[:]...)
		// Cached rasters are validated or decoded within the 32-pixel bounds.
		data = append(data, byte(raster.Width), byte(raster.Height)) //nolint:gosec // dimensions are bounded by MaxSide
		for _, pixel := range raster.Pixels {
			data = binary.LittleEndian.AppendUint32(data, pixel)
		}
	}
	sum := sha256.Sum256(data)
	data = append(data, sum[:]...)
	return data
}
