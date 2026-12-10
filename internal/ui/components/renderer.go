package components

import (
	"fmt"
	"image/color"
	"strings"

	"charm.land/lipgloss/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ascii"
	"github.com/BlackGiack/kankuro/internal/ascii/characters"
)

func RenderAgentFace(faceStyle string) string {
	if faceStyle == "" {
		faceStyle = "neutral"
	}

	face := characters.NewFace(ascii.WithStyle(faceStyle))
	w, _ := face.Bounds()
	canvas := ascii.NewCanvas(w, 1)
	face.Render(canvas, 0, 0)
	return canvas.String()
}

// RenderPuppetArtwork renders focused artwork data without a registry type.
func RenderPuppetArtwork(puppetName string, builtin bool, lines []string) string {
	if puppetName == "" {
		puppetName, builtin = "kankuro", true
	}
	if builtin {
		puppet := characters.NewPuppet(func(c *ascii.Config) { c.Set("style", puppetName) })
		w, h := puppet.Bounds()
		canvas := ascii.NewCanvas(w, h)
		puppet.Render(canvas, 0, 0)
		return canvas.String()
	}
	canvas := ascii.NewCanvas(maxLineWidth(lines), len(lines))
	for i, line := range lines {
		canvas.DrawText(0, i, line)
	}
	return canvas.String()
}

func maxLineWidth(lines []string) int {
	w := 0
	for _, l := range lines {
		if lipgloss.Width(l) > w {
			w = lipgloss.Width(l)
		}
	}
	return w
}

// PreferredArtworkWidth and PreferredArtworkHeight bound the PNG viewport in terminal cells.
const (
	PreferredArtworkWidth  = 16
	PreferredArtworkHeight = 8
	pixelsPerCell          = 2
	colorMask              = 255
	colorByteBits          = 8
	redShift               = 24
	greenShift             = 16
	blueShift              = 8
)

// RenderRaster renders a bounded raster as terminal half blocks.
func RenderRaster(r contracts.PuppetRaster, width, height int) string {
	return RenderRasterOn(r, width, height, nil)
}

func RenderRasterOn(r contracts.PuppetRaster, width, height int, background color.Color) string {
	if !r.Valid() || width <= 0 || height <= 0 {
		return ""
	}
	// Leave the pixel height unchanged when the raster fits in the box.
	pixelHeight := r.Height
	if height < (r.Height-1)/pixelsPerCell+1 {
		pixelHeight = height * pixelsPerCell
	}
	r = r.Fit(width, pixelHeight)
	pixel := func(x, y int) uint32 {
		if y >= r.Height {
			return 0
		}
		return r.Pixels[y*r.Width+x]
	}
	// Each styled cell resets its colors. Paint transparent pixels with the
	// supplied background so those resets cannot expose the terminal default.
	cellStyle := lipgloss.NewStyle()
	var br, bg, bb uint32
	if background != nil {
		cellStyle = cellStyle.Background(background)
		br, bg, bb, _ = background.RGBA()
	}
	blankCell := cellStyle.Render(" ")
	colorOf := func(p uint32) color.Color {
		a := p & colorMask
		blend := func(v, base uint32) uint32 { return (v*a + (base>>colorByteBits)*(colorMask-a)) / colorMask }
		return lipgloss.Color(
			fmt.Sprintf(
				"#%02x%02x%02x",
				blend((p>>redShift)&colorMask, br),
				blend((p>>greenShift)&colorMask, bg),
				blend((p>>blueShift)&colorMask, bb),
			),
		)
	}
	var out strings.Builder
	for y := 0; y < r.Height; y += pixelsPerCell {
		if y > 0 {
			out.WriteByte('\n')
		}
		for x := range r.Width {
			upper, lower := pixel(x, y), pixel(x, y+1)
			u, l := upper&colorMask != 0, lower&colorMask != 0
			switch {
			case u && l:
				out.WriteString(lipgloss.NewStyle().Foreground(colorOf(upper)).Background(colorOf(lower)).Render("▀"))
			case u:
				out.WriteString(cellStyle.Foreground(colorOf(upper)).Render("▀"))
			case l:
				out.WriteString(cellStyle.Foreground(colorOf(lower)).Render("▄"))
			default:
				out.WriteString(blankCell)
			}
		}
	}
	return out.String()
}

func RenderArtwork(name string, builtin bool, lines []string, raster contracts.PuppetRaster, width, height int) string {
	if raster.Valid() {
		return RenderRaster(raster, width, height)
	}
	return ClipBlock(renderTextArtwork(name, builtin, lines), width, height)
}

func renderTextArtwork(name string, builtin bool, lines []string) string {
	if builtin || name == "" {
		return RenderPuppetArtwork(name, builtin, nil)
	}
	safe := make([]string, len(lines))
	for i, line := range lines {
		safe[i] = DisplayText(line)
	}
	return strings.Join(safe, "\n")
}
