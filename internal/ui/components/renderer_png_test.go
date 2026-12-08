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
