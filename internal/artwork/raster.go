// Package artwork holds bounded, terminal-independent puppet image data.
package artwork

import (
	"bytes"
	"errors"
	"image"
	"image/color"
	"image/png"
	"io"
)

// CacheRevision changes when PNG acceptance or raster sampling changes.
const CacheRevision = "png-raster-v1"
const maxBytes = 8 << 20
const maxPixels = 16_000_000
const channelMax = 255

// Raster holds row-major pixels packed as 0xRRGGBBAA.
type Raster struct {
	Width  int      `yaml:"width"`
	Height int      `yaml:"height"`
	Pixels []uint32 `yaml:"pixels"`
}

// Valid checks the raster shape without multiplying dimensions.
func (r Raster) Valid() bool {
	return r.Width > 0 && r.Height > 0 && len(r.Pixels)%r.Width == 0 && len(r.Pixels)/r.Width == r.Height
}

// Clone detaches the pixel data from the original raster.
func (r Raster) Clone() Raster {
	r.Pixels = append([]uint32(nil), r.Pixels...)
	return r
}

// Fit shrinks the raster within the supplied pixel bounds. If it already fits,
// the result shares the original pixels.
func (r Raster) Fit(maxWidth, maxHeight int) Raster {
	if !r.Valid() || maxWidth <= 0 || maxHeight <= 0 {
		return Raster{}
	}
	if r.Width <= maxWidth && r.Height <= maxHeight {
		return r
	}
	return Sample(rasterImage{r}, maxWidth, maxHeight)
}

type rasterImage struct{ Raster }

func (r rasterImage) ColorModel() color.Model { return color.NRGBAModel }
func (r rasterImage) Bounds() image.Rectangle { return image.Rect(0, 0, r.Width, r.Height) }
func (r rasterImage) At(x, y int) color.Color {
	if !image.Pt(x, y).In(r.Bounds()) {
		return color.NRGBA{}
	}
	pixel := r.Pixels[y*r.Width+x]
	return color.NRGBA{
		R: uint8(pixel >> redShift),
		G: uint8((pixel >> greenShift) & channelMax),
		B: uint8((pixel >> blueShift) & channelMax),
		A: uint8(pixel & channelMax),
	}
}

// ReadPNG reads the exact bounded input used for decoding and cache keys.
func ReadPNG(reader io.Reader) ([]byte, error) {
	data, err := io.ReadAll(io.LimitReader(reader, maxBytes+1))
	if err != nil {
		return nil, err
	}
	if len(data) > maxBytes {
		return nil, errors.New("PNG exceeds byte limit")
	}
	return data, nil
}

// DecodePNG decodes a bounded PNG byte slice.
func DecodePNG(data []byte, maxWidth, maxHeight int) (Raster, error) {
	if maxWidth <= 0 || maxHeight <= 0 {
		return Raster{}, errors.New("invalid PNG target dimensions")
	}
	if len(data) > maxBytes {
		return Raster{}, errors.New("PNG exceeds byte limit")
	}
	cfg, err := png.DecodeConfig(bytes.NewReader(data))
	if err != nil {
		return Raster{}, err
	}
	if cfg.Width <= 0 || cfg.Height <= 0 || cfg.Width > maxPixels/cfg.Height {
		return Raster{}, errors.New("PNG exceeds pixel limit")
	}
	img, err := png.Decode(bytes.NewReader(data))
	if err != nil {
		return Raster{}, err
	}
	return Sample(img, maxWidth, maxHeight), nil
}

func Sample(img image.Image, maxWidth, maxHeight int) Raster {
	b := img.Bounds()
	w, h := b.Dx(), b.Dy()
	if w <= 0 || h <= 0 || maxWidth <= 0 || maxHeight <= 0 {
		return Raster{}
	}
	nw, nh := w, h
	if nw > maxWidth {
		nh = max(1, nh*maxWidth/nw)
		nw = maxWidth
	}
	if nh > maxHeight {
		nw = max(1, nw*maxHeight/nh)
		nh = maxHeight
	}
	r := Raster{Width: nw, Height: nh, Pixels: make([]uint32, nw*nh)}
	for y := range nh {
		for x := range nw {
			if nw == w && nh == h {
				c, ok := color.NRGBAModel.Convert(img.At(b.Min.X+x, b.Min.Y+y)).(color.NRGBA)
				if !ok {
					panic("NRGBAModel returned a non-NRGBA color")
				}
				r.Pixels[y*nw+x] = pack(c)
				continue
			}
			r.Pixels[y*nw+x] = areaSample(img, b, x, y, nw, nh)
		}
	}
	return r
}

// areaSample averages premultiplied colors over the exact source footprint.
func areaSample(img image.Image, bounds image.Rectangle, x, y, width, height int) uint32 {
	w, h := bounds.Dx(), bounds.Dy()
	left, right := x*w, (x+1)*w
	top, bottom := y*h, (y+1)*h
	var red, green, blue, alpha, area uint64
	for sy := top / height; sy < (bottom+height-1)/height; sy++ {
		wy := min(bottom, (sy+1)*height) - max(top, sy*height)
		for sx := left / width; sx < (right+width-1)/width; sx++ {
			wx := min(right, (sx+1)*width) - max(left, sx*width)
			if wx <= 0 || wy <= 0 {
				continue
			}
			weight := uint64(wx) * uint64(wy)
			r, g, b, a := img.At(bounds.Min.X+sx, bounds.Min.Y+sy).RGBA()
			red += uint64(r) * weight
			green += uint64(g) * weight
			blue += uint64(b) * weight
			alpha += uint64(a) * weight
			area += weight
		}
	}
	if alpha == 0 {
		return 0
	}
	const channel16To8 = 257
	channel := func(v uint64) uint8 { return uint8(min(channelMax, (v*channelMax+alpha/2)/alpha)) }
	a := uint8(min(channelMax, (alpha+area*channel16To8/2)/(area*channel16To8)))
	return pack(color.NRGBA{R: channel(red), G: channel(green), B: channel(blue), A: a})
}

const (
	redShift   = 24
	greenShift = 16
	blueShift  = 8
)

func pack(c color.NRGBA) uint32 {
	return uint32(c.R)<<redShift | uint32(c.G)<<greenShift | uint32(c.B)<<blueShift | uint32(c.A)
}
