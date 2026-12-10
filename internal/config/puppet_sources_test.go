package config_test

import (
	"bytes"
	"encoding/binary"
	"hash/crc32"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"unicode/utf8"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"

	"github.com/BlackGiack/kankuro/internal/config"
)

func TestListPuppetSources_EmptyDefault(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}
	sources, err := repo.ListPuppetSources()
	if err != nil {
		t.Fatalf("list puppet sources: %v", err)
	}
	if len(sources) != 0 {
		t.Fatalf("expected 0 sources, got %d", len(sources))
	}
}

func TestSavePuppetSources_Persists(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}
	paths := []string{"/tmp/puppets/one", "/tmp/puppets/two"}
	if err = repo.SavePuppetSources(paths); err != nil {
		t.Fatalf("save puppet sources: %v", err)
	}
	got, err := repo.ListPuppetSources()
	if err != nil {
		t.Fatalf("list puppet sources: %v", err)
	}
	if len(got) != 2 || got[0] != "/tmp/puppets/one" || got[1] != "/tmp/puppets/two" {
		t.Fatalf("expected [one two], got %v", got)
	}
}

func TestSyncPuppetsFromSources_DiscoversValidFiles(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	sourceRoot := t.TempDir()
	crow := filepath.Join(sourceRoot, "crow.puppet")
	fox := filepath.Join(sourceRoot, "fox.puppet")
	if err = os.WriteFile(crow, []byte("  ^ ^  \n (o o) \n ( vvv )\n \\_____/"), 0o644); err != nil {
		t.Fatalf("write crow: %v", err)
	}
	if err = os.WriteFile(fox, []byte(" /\\_/\\ \n( -.- )\n >(T)< \n || || "), 0o644); err != nil {
		t.Fatalf("write fox: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{sourceRoot},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}

	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatalf("sync: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list puppets: %v", err)
	}

	builtinCount := 6
	if len(puppets) != builtinCount+2 {
		t.Fatalf("expected %d puppets (6 builtins + crow + fox), got %d", builtinCount+2, len(puppets))
	}

	found := map[string]bool{}
	for _, p := range puppets {
		found[p.Name] = true
		if p.Name == "crow" && len(p.Lines) != 4 {
			t.Errorf("crow should have 4 lines, got %d", len(p.Lines))
		}
		if p.Name == "fox" && len(p.Lines) != 4 {
			t.Errorf("fox should have 4 lines, got %d", len(p.Lines))
		}
	}
	if !found["crow"] || !found["fox"] {
		t.Error("expected crow and fox to be discovered")
	}
}

func TestSyncPuppetsFromSources_IgnoresHiddenAndNonPuppet(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	sourceRoot := t.TempDir()
	if err = os.WriteFile(filepath.Join(sourceRoot, ".hidden.puppet"), []byte("data"), 0o644); err != nil {
		t.Fatalf("write hidden: %v", err)
	}
	if err = os.WriteFile(filepath.Join(sourceRoot, "readme.txt"), []byte("hello"), 0o644); err != nil {
		t.Fatalf("write txt: %v", err)
	}
	if err = os.MkdirAll(filepath.Join(sourceRoot, "subdir.puppet"), 0o755); err != nil {
		t.Fatalf("mkdir dir: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{sourceRoot},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}

	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatalf("sync: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list: %v", err)
	}

	if len(puppets) != 6 {
		t.Fatalf("expected 6 built-in puppets only, got %d", len(puppets))
	}
}

func TestSyncPuppetsFromSources_TruncatesOversized(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	sourceRoot := t.TempDir()
	tooManyLines := strings.Repeat("x\n", 9)
	tooWide := "12345678901234567\n"

	if err = os.WriteFile(filepath.Join(sourceRoot, "tall.puppet"), []byte(tooManyLines), 0o644); err != nil {
		t.Fatalf("write tall: %v", err)
	}
	if err = os.WriteFile(filepath.Join(sourceRoot, "wide.puppet"), []byte(tooWide), 0o644); err != nil {
		t.Fatalf("write wide: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{sourceRoot},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}

	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatalf("sync: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list: %v", err)
	}

	for _, p := range puppets {
		switch p.Name {
		case "tall":
			if len(p.Lines) != 8 {
				t.Errorf("tall: expected 8 lines, got %d", len(p.Lines))
			}
		case "wide":
			if len(p.Lines) != 1 || p.Lines[0] != "1234567890123456" {
				t.Errorf("wide: expected one 16-column line, got %q", p.Lines)
			}
		}
	}
}

func TestSyncPuppetsFromSources_BuiltinsAlwaysPresent(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list puppets: %v", err)
	}

	if len(puppets) != 6 {
		t.Fatalf("expected 6 built-in puppets with no sources configured, got %d", len(puppets))
	}
}

func TestSyncPuppetsFromSources_CustomBuiltinCollision(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	sourceRoot := t.TempDir()
	colliding := filepath.Join(sourceRoot, "kankuro.puppet")
	if err = os.WriteFile(colliding, []byte("custom\n"), 0o644); err != nil {
		t.Fatalf("write collision: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{sourceRoot},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}

	err = repo.SyncPuppetsFromSources()
	if err == nil {
		t.Fatal("expected error for collision, got nil")
	}
	if !strings.Contains(err.Error(), "kankuro") {
		t.Errorf("expected error to mention colliding name, got: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list: %v", err)
	}

	for _, p := range puppets {
		if p.Name == "kankuro" && !p.Builtin {
			t.Error("built-in kankuro should win over custom")
		}
	}
}

func TestSyncPuppetsFromSources_DuplicateCustomNames(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	srcA := t.TempDir()
	srcB := t.TempDir()
	if err = os.WriteFile(filepath.Join(srcA, "crow.puppet"), []byte("aaa\nbbb\n"), 0o644); err != nil {
		t.Fatalf("write srcA/crow: %v", err)
	}
	if err = os.WriteFile(filepath.Join(srcB, "crow.puppet"), []byte("ccc\nddd\n"), 0o644); err != nil {
		t.Fatalf("write srcB/crow: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{srcA, srcB},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}

	err = repo.SyncPuppetsFromSources()
	if err == nil {
		t.Fatal("expected error for duplicate names, got nil")
	}
	if !strings.Contains(err.Error(), "crow") {
		t.Errorf("expected error to mention duplicate name, got: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list: %v", err)
	}

	count := 0
	for _, p := range puppets {
		if p.Name == "crow" {
			count++
		}
	}
	if count != 1 {
		t.Fatalf("expected exactly 1 crow puppet (no duplicates), got %d", count)
	}
}

func TestListPuppets_Sorting(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatalf("new repo: %v", err)
	}

	sourceRoot := t.TempDir()
	if err = os.WriteFile(filepath.Join(sourceRoot, "zebra.puppet"), []byte("z\n"), 0o644); err != nil {
		t.Fatalf("write zebra: %v", err)
	}
	if err = os.WriteFile(filepath.Join(sourceRoot, "aardvark.puppet"), []byte("a\n"), 0o644); err != nil {
		t.Fatalf("write aardvark: %v", err)
	}

	if err = repo.WritePuppetSourcesFile(config.PuppetSourcesFile{
		SchemaVersion: config.SchemaVersion,
		Paths:         []string{sourceRoot},
	}); err != nil {
		t.Fatalf("write sources: %v", err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatalf("sync: %v", err)
	}

	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatalf("list: %v", err)
	}

	builtinNames := []string{"cat", "darth", "default", "kankuro", "strawhat", "totoro"}
	customIdx := len(builtinNames)
	for i, name := range builtinNames {
		if puppets[i].Name != name {
			t.Errorf("expected builtin %q at index %d, got %q", name, i, puppets[i].Name)
		}
	}
	if len(puppets) != 8 {
		t.Fatalf("expected 8 puppets (6 builtins + aardvark + zebra), got %d", len(puppets))
	}
	rest := puppets[customIdx:]
	if rest[0].Name != "aardvark" || rest[1].Name != "zebra" {
		t.Errorf("expected custom puppets sorted alphabetically, got %v", rest)
	}
}

//nolint:gocognit // This integration test checks mixed sources and their persisted result together.
func TestSyncPNGPuppetsMixedAndInvalid(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	dir := t.TempDir()
	data, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	for name, content := range map[string][]byte{"image.PNG": data, "collision.puppet": []byte("duplicate"), "collision.png": data, "kankuro.png": data, "broken.png": []byte("invalid"), "text.puppet": []byte("legacy")} {
		if err = os.WriteFile(filepath.Join(dir, name), content, 0o600); err != nil {
			t.Fatal(err)
		}
	}
	if err = repo.SavePuppetSources([]string{dir}); err != nil {
		t.Fatal(err)
	}
	err = repo.SyncPuppetsFromSources()
	if err == nil || !strings.Contains(err.Error(), "broken.png") || !strings.Contains(err.Error(), "duplicate") ||
		!strings.Contains(err.Error(), "built-in") {
		t.Fatalf("warnings: %v", err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	var imagePuppet config.Puppet
	var textFound bool
	for _, p := range puppets {
		if p.Name == "image" {
			imagePuppet = p
		}
		if p.Name == "text" && len(p.Lines) == 1 && p.Lines[0] == "legacy" {
			textFound = true
		}
	}
	if !imagePuppet.Raster.Valid() || !textFound {
		t.Fatalf("registry: %+v", puppets)
	}
	id := imagePuppet.ID
	err = repo.SyncPuppetsFromSources()
	if err == nil {
		t.Fatal("expected warnings")
	}
	puppets, err = repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, p := range puppets {
		if p.Name == "image" && (p.ID != id || !p.Raster.Valid()) {
			t.Fatalf("unstable image: %+v", p)
		}
	}
}

//nolint:gocognit // This integration test checks both limits and legacy registry compatibility.
func TestSyncPNGSizeLimitsAndLegacyRegistry(t *testing.T) {
	dir := t.TempDir()
	fixture, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "valid.png"), fixture, 0600); err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "bytes.png"), make([]byte, (8<<20)+1), 0600); err != nil {
		t.Fatal(err)
	}
	// An IHDR with dimensions just over the source pixel limit; decoding pixels must not begin.
	var header bytes.Buffer
	header.WriteString("\x89PNG\r\n\x1a\n")
	ihdr := make([]byte, 13)
	binary.BigEndian.PutUint32(ihdr[0:4], 4001)
	binary.BigEndian.PutUint32(ihdr[4:8], 4000)
	ihdr[8] = 8
	ihdr[9] = 6
	if err = binary.Write(&header, binary.BigEndian, uint32(len(ihdr))); err != nil {
		t.Fatal(err)
	}
	header.WriteString("IHDR")
	header.Write(ihdr)
	if err = binary.Write(&header, binary.BigEndian, crc32.ChecksumIEEE(append([]byte("IHDR"), ihdr...))); err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "pixels.png"), header.Bytes(), 0600); err != nil {
		t.Fatal(err)
	}
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{dir}); err != nil {
		t.Fatal(err)
	}
	err = repo.SyncPuppetsFromSources()
	if err == nil || !strings.Contains(err.Error(), "bytes.png: PNG exceeds byte limit") ||
		!strings.Contains(err.Error(), "pixels.png: PNG exceeds pixel limit") {
		t.Fatalf("warnings: %v", err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	found := false
	for _, p := range puppets {
		if p.Name == "valid" && p.Raster.Valid() {
			found = true
		}
	}
	if !found {
		t.Fatal("valid sibling missing")
	}
	// A record with no raster fields is the format used by pre-PNG registries.
	legacy := []byte(
		"schema_version: 1\npuppets:\n  - id: legacy-id\n    name: legacy\n    source: legacy.puppet\n    lines: [LEGACY ART]\n",
	)
	if err = os.WriteFile(filepath.Join(repo.Dir(), config.PuppetsFilename), legacy, 0600); err != nil {
		t.Fatal(err)
	}
	puppets, err = repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, p := range puppets {
		if p.ID == "legacy-id" {
			if got := components.RenderArtwork(p.Name, p.Builtin, p.Lines, p.Raster, 10, 5); !strings.Contains(got, "LEGACY ART") {
				t.Fatalf("legacy render: %q", got)
			}
			return
		}
	}
	t.Fatal("legacy record missing")
}

//nolint:gocognit // This integration test checks the legacy card before and after the sync.
func TestSameStemPNGPreservesTextPuppet(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	dir := t.TempDir()
	textPath := filepath.Join(dir, "fox.puppet")
	if err = os.WriteFile(textPath, []byte("TEXT FOX"), 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{dir}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	before, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	var textID string
	for _, p := range before {
		if p.Name == "fox" {
			textID = p.ID
		}
	}
	if textID == "" {
		t.Fatal("text puppet missing")
	}
	pngData, err := os.ReadFile("../../tests/e2e/testdata/puppets/25.png")
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "fox.png"), pngData, 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err == nil || !strings.Contains(err.Error(), "duplicate") {
		t.Fatalf("sync warning: %v", err)
	}
	after, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	var choices contracts.DisplayChoices
	for _, p := range after {
		choices.Puppets = append(
			choices.Puppets,
			contracts.PuppetChoice{ID: p.ID, Name: p.Name, Builtin: p.Builtin, Lines: p.Lines, Raster: p.Raster},
		)
	}
	row := models.CardRows([]contracts.CardSummary{{Puppet: "fox"}}, choices)[0]
	if row.PuppetRaster.Valid() ||
		!strings.Contains(
			components.RenderArtwork(row.PuppetName, row.PuppetBuiltin, row.PuppetLines, row.PuppetRaster, 10, 5),
			"TEXT FOX",
		) {
		t.Fatalf("legacy card changed: %+v", row)
	}
	for _, p := range after {
		if p.Name == "fox" {
			if p.ID != textID || p.Source != textPath {
				t.Fatalf("text identity changed: %+v", p)
			}
			return
		}
	}
	t.Fatal("text puppet missing after sync")
}

func TestPuppetSourceTruncatesByDisplayWidth(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	source := t.TempDir()
	if err = os.WriteFile(filepath.Join(source, "wide.puppet"), []byte("12345678901234界X\n"), 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, puppet := range puppets {
		if puppet.Name == "wide" {
			if puppet.Lines[0] != "12345678901234界" {
				t.Fatalf("got %q", puppet.Lines[0])
			}
			return
		}
	}
	t.Fatal("puppet missing")
}

func TestPuppetSourceNormalizesAndBoundsText(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	source := t.TempDir()
	content := strings.Repeat("A\t", 11) + "\n" + "A" + strings.Repeat("\u0301", 4096) + "\n"
	if err = os.WriteFile(filepath.Join(source, "controls.puppet"), []byte(content), 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, puppet := range puppets {
		if puppet.Name != "controls" {
			continue
		}
		if puppet.Lines[0] != strings.Repeat("A ", 8) {
			t.Fatalf("normalized line: %q", puppet.Lines[0])
		}
		if len(puppet.Lines[1]) > 256 || !utf8.ValidString(puppet.Lines[1]) {
			t.Fatalf("invalid or oversized line: %d bytes", len(puppet.Lines[1]))
		}
		return
	}
	t.Fatal("puppet missing")
}

func TestPuppetSourceKeycapsAndCharsetEscape(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	source := t.TempDir()
	content := strings.Repeat("1️⃣", 11) + "\n\x1b(Babcdefgh\n"
	if err = os.WriteFile(filepath.Join(source, "unicode.puppet"), []byte(content), 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, puppet := range puppets {
		if puppet.Name != "unicode" {
			continue
		}
		if puppet.Lines[0] != strings.Repeat("1️⃣", 8) || components.DisplayText(puppet.Lines[1]) != "abcdefgh" {
			t.Fatalf("unexpected imported lines: %q", puppet.Lines)
		}
		return
	}
	t.Fatal("puppet missing")
}

func TestPuppetSourceMeasuresAfterNormalizingEscapes(t *testing.T) {
	repo, err := config.NewFileRepository(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	source := t.TempDir()
	content := "1234567890123451\x1b[0m\uFE0F\u20E3\nabc\x1b[31\n"
	if err = os.WriteFile(filepath.Join(source, "escaped.puppet"), []byte(content), 0600); err != nil {
		t.Fatal(err)
	}
	if err = repo.SavePuppetSources([]string{source}); err != nil {
		t.Fatal(err)
	}
	if err = repo.SyncPuppetsFromSources(); err != nil {
		t.Fatal(err)
	}
	puppets, err := repo.ListPuppets()
	if err != nil {
		t.Fatal(err)
	}
	for _, puppet := range puppets {
		if puppet.Name != "escaped" {
			continue
		}
		if puppet.Lines[0] != "123456789012345" || puppet.Lines[1] != "abc" {
			t.Fatalf("unexpected imported lines: %q", puppet.Lines)
		}
		return
	}
	t.Fatal("puppet missing")
}
