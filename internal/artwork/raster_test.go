package artwork_test

import (
	"bytes"
	"image"
	"image/color"
	"image/png"
	"math"
	"testing"

	"github.com/BlackGiack/kankuro/internal/artwork"
)

func TestSampleFitsAndPreservesSmallImages(t *testing.T) {
	for _, tc := range []struct{ w, h, wantW, wantH int }{{40, 20, 10, 5}, {20, 40, 5, 10}, {2, 3, 2, 3}} {
		img := image.NewNRGBA(image.Rect(0, 0, tc.w, tc.h))
		img.Set(0, 0, color.NRGBA{R: 255, A: 128})
		got := artwork.Sample(img, 10, 10)
		wantPixel := uint32(0xff000008)
		if tc.w == 2 && tc.h == 3 {
			wantPixel = 0xff000080
		}
		if !got.Valid() || got.Width != tc.wantW || got.Height != tc.wantH || got.Pixels[0] != wantPixel {
			t.Errorf("%dx%d: %+v", tc.w, tc.h, got)
		}
	}
}

func TestDecodeKeepsThinTransparentStroke(t *testing.T) {
	img := image.NewNRGBA(image.Rect(0, 0, 40, 40))
	for y := range 40 {
		for x := 1; x <= 3; x++ {
			img.SetNRGBA(x, y, color.NRGBA{R: 255, G: 255, A: 255})
		}
	}
	var encoded bytes.Buffer
	if err := png.Encode(&encoded, img); err != nil {
		t.Fatal(err)
	}
	raster, err := artwork.DecodePNG(encoded.Bytes(), 10, 10)
	if err != nil {
		t.Fatal(err)
	}
	for y := range 10 {
		if got := raster.Pixels[y*10]; got != 0xffff00bf {
			t.Fatalf("stroke row %d = %#x", y, got)
		}
	}
}

func TestSampleIgnoresTransparentColor(t *testing.T) {
	img := image.NewNRGBA(image.Rect(0, 0, 2, 1))
	img.SetNRGBA(0, 0, color.NRGBA{R: 255, A: 255})
	img.SetNRGBA(1, 0, color.NRGBA{B: 255, A: 0})
	got := artwork.Sample(img, 1, 1)
	if got.Pixels[0] != 0xff000080 {
		t.Fatalf("averaged color = %#x", got.Pixels[0])
	}
}

func TestRasterShapeAndClone(t *testing.T) {
	raster := artwork.Raster{Width: 32, Height: 32, Pixels: make([]uint32, 32*32)}
	if !raster.Valid() {
		t.Fatal("32×32 raster should be valid")
	}
	copied := raster.Clone()
	copied.Pixels[0] = 1
	if raster.Pixels[0] != 0 {
		t.Fatal("clone shares pixel data")
	}
	for _, invalid := range []artwork.Raster{
		{Width: 0, Height: 1},
		{Width: 2, Height: 2, Pixels: make([]uint32, 3)},
		{Width: math.MaxInt/2 + 1, Height: 2},
		{Width: 1, Height: -1},
	} {
		if invalid.Valid() {
			t.Errorf("accepted invalid raster: %+v", invalid)
		}
	}
}
