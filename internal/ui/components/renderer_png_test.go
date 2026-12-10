package components_test

import (
	"bytes"
	"image/color"
	"strings"
	"testing"

	"github.com/charmbracelet/colorprofile"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/charmbracelet/x/ansi"
)

func TestRenderRasterHalfBlocksAndBounds(t *testing.T) {
	r := contracts.PuppetRaster{Width: 2, Height: 3, Pixels: []uint32{0xff0000ff, 0, 0x0000ffff, 0x00ff00ff, 0, 0xffffffff}}
	got := components.RenderRaster(r, 10, 5)
	if plain := ansi.Strip(got); plain != "▀▄\n ▀" {
		t.Fatalf("half blocks: %q", plain)
	}
	if !strings.Contains(got, "\x1b[") {
		t.Fatalf("missing color: %q", got)
	}
	if ansi.StringWidth(strings.Split(got, "\n")[0]) != 2 {
		t.Fatalf("wrong width: %q", got)
	}
	if out := components.RenderRaster(r, 1, 1); ansi.StringWidth(out) > 1 || strings.Count(out, "\n") > 0 {
		t.Fatalf("bounds: %q", out)
	}
}

func TestRenderRasterColorsAndPalette(t *testing.T) {
	r := contracts.PuppetRaster{Width: 1, Height: 2, Pixels: []uint32{0xff000080, 0x0000ffff}}
	got := components.RenderRasterOn(r, 1, 1, color.RGBA{R: 20, G: 40, B: 60, A: 255})
	// The upper red pixel is composited over (20, 40, 60); the lower is opaque blue.
	for _, want := range []string{"38;2;137;19;29", "48;2;0;0;255", "▀"} {
		if !strings.Contains(got, want) {
			t.Fatalf("missing %q in %q", want, got)
		}
	}
	var output bytes.Buffer
	writer := colorprofile.Writer{Forward: &output, Profile: colorprofile.ANSI256}
	if _, err := writer.Write([]byte(got)); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(output.String(), "38;5;") || !strings.Contains(output.String(), "48;5;") || ansi.Strip(output.String()) != "▀" {
		t.Fatalf("256-color result: %q", output.String())
	}
}

func TestRenderRasterOnPaintsTransparentCells(t *testing.T) {
	r := contracts.PuppetRaster{Width: 3, Height: 2, Pixels: []uint32{
		0xff0000ff, 0, 0,
		0, 0, 0x0000ffff,
	}}
	got := components.RenderRasterOn(r, 3, 1, color.RGBA{R: 26, G: 26, B: 26, A: 255})
	if plain := ansi.Strip(got); plain != "▀ ▄" {
		t.Fatalf("half blocks: %q", plain)
	}
	if count := strings.Count(got, "48;2;26;26;26"); count != 3 {
		t.Fatalf("expected a background on all three cells, got %d in %q", count, got)
	}
}

func TestRenderRasterPreferredViewport(t *testing.T) {
	r := contracts.PuppetRaster{Width: 16, Height: 16, Pixels: make([]uint32, 16*16)}
	for i := range r.Pixels {
		r.Pixels[i] = 0xff0000ff
	}
	r.Pixels[0], r.Pixels[15], r.Pixels[15*16], r.Pixels[16*16-1] = 0x00ff00ff, 0x0000ffff, 0xffff00ff, 0xff00ffff
	out := components.RenderRaster(r, components.PreferredArtworkWidth, components.PreferredArtworkHeight)
	lines := strings.Split(ansi.Strip(out), "\n")
	if len(lines) != 8 {
		t.Fatalf("got %d rows", len(lines))
	}
	for _, line := range lines {
		if ansi.StringWidth(line) != 16 {
			t.Fatalf("wrong row width: %q", line)
		}
	}
	for _, color := range []string{"38;2;0;255;0", "38;2;0;0;255", "48;2;255;255;0", "48;2;255;0;255"} {
		if !strings.Contains(out, color) {
			t.Errorf("edge color %s missing", color)
		}
	}
	for _, tc := range []struct{ width, height, boxW, boxH, wantW, wantH int }{
		{32, 32, 16, 8, 16, 8}, {32, 16, 16, 8, 16, 4}, {5, 3, 16, 8, 5, 2}, {16, 16, 7, 3, 6, 3},
	} {
		raster := contracts.PuppetRaster{Width: tc.width, Height: tc.height, Pixels: make([]uint32, tc.width*tc.height)}
		for i := range raster.Pixels {
			raster.Pixels[i] = 0xffffffff
		}
		got := strings.Split(ansi.Strip(components.RenderRaster(raster, tc.boxW, tc.boxH)), "\n")
		if len(got) != tc.wantH || ansi.StringWidth(got[0]) != tc.wantW {
			t.Errorf("%+v: %dx%d", tc, ansi.StringWidth(got[0]), len(got))
		}
	}
}
