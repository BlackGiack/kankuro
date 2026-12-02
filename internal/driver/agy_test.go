package driver_test

import (
	"bytes"
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"slices"
	"sync"
	"testing"

	"github.com/BlackGiack/kankuro/internal/driver"
)

func TestAgyResumeRegistry(t *testing.T) {
	d := driver.NewBuiltinRegistry().Get("agy")
	if _, ok := d.(*driver.AntigravityCLIDriver); !ok {
		t.Fatalf("driver = %T", d)
	}
	if len(d.SetSession("")) != 0 {
		t.Fatal("empty ID produced arguments")
	}
	id := "opaque id; $(echo nope)"
	if got := d.SetSession(id); !slices.Equal(got, []string{"--resume", id}) {
		t.Fatalf("args = %#v", got)
	}
}

func agyFixture(t *testing.T) (string, string) {
	t.Helper()
	home := t.TempDir()
	t.Setenv("HOME", home)
	return home, filepath.Join(home, ".gemini/antigravity-cli/settings.json")
}

func readAgyFile(t *testing.T, path string) []byte {
	t.Helper()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	return data
}

func assertAgyMode(t *testing.T, path string, want os.FileMode) {
	t.Helper()
	info, err := os.Stat(path)
	if err != nil {
		t.Fatal(err)
	}
	if info.Mode().Perm() != want {
		t.Fatalf("mode = %o, want %o", info.Mode().Perm(), want)
	}
}

func TestAgyTrustCreatesFile(t *testing.T) {
	home, path := agyFixture(t)
	ctx := context.Background()
	if err := driver.RemoveWorkspaceTrust(ctx, "/missing", nil); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(path); !os.IsNotExist(err) {
		t.Fatalf("removal created file: %v", err)
	}
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(ctx, "~/target"); err != nil {
		t.Fatal(err)
	}
	assertAgyMode(t, path, 0600)
	var cfg struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if err := json.Unmarshal(readAgyFile(t, path), &cfg); err != nil {
		t.Fatal(err)
	}
	if !slices.Equal(cfg.Paths, []string{filepath.Join(home, "target")}) {
		t.Fatalf("paths = %v", cfg.Paths)
	}
}

func TestAgyTrustPreservesSettingsAndRemovesExactPaths(t *testing.T) {
	home, path := agyFixture(t)
	target := filepath.Join(home, "target")
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	seed := `{"colorScheme":"dark","model":"x","toolPermission":{"large":12345678901234567890},` +
		`"trustedWorkspaces":["/other",` + string(mustJSON(t, target)) + `,` +
		string(mustJSON(t, target+"-extra")) + `,` + string(mustJSON(t, target)) + `]}`
	if err := os.WriteFile(path, []byte(seed), 0640); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, 0640); err != nil {
		t.Fatal(err)
	}
	ctx := context.Background()
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(ctx, target); err != nil {
		t.Fatal(err)
	}
	if string(readAgyFile(t, path)) != seed {
		t.Fatal("repeat grant rewrote file")
	}
	if err := driver.RemoveWorkspaceTrust(ctx, target, nil); err != nil {
		t.Fatal(err)
	}
	data := readAgyFile(t, path)
	var cfg map[string]json.RawMessage
	if err := json.Unmarshal(data, &cfg); err != nil {
		t.Fatal(err)
	}
	var paths []string
	if err := json.Unmarshal(cfg["trustedWorkspaces"], &paths); err != nil {
		t.Fatal(err)
	}
	var compact bytes.Buffer
	if err := json.Compact(&compact, cfg["toolPermission"]); err != nil {
		t.Fatal(err)
	}
	if !slices.Equal(paths, []string{"/other", target + "-extra"}) || compact.String() != `{"large":12345678901234567890}` {
		t.Fatalf("unexpected settings: %s", data)
	}
	assertAgyMode(t, path, 0640)
	if err := driver.RemoveWorkspaceTrust(ctx, target, nil); err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(readAgyFile(t, path), data) {
		t.Fatal("repeat removal rewrote file")
	}
}

func TestAgyTrustMissingFieldAndCancellation(t *testing.T) {
	home, path := agyFixture(t)
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte(`{"model":"x"}`), 0600); err != nil {
		t.Fatal(err)
	}
	d := driver.NewAntigravityCLIDriver()
	if err := d.PrepareWorkspace(context.Background(), filepath.Join(home, "target")); err != nil {
		t.Fatal(err)
	}
	before := readAgyFile(t, path)
	var settings struct {
		Model string   `json:"model"`
		Paths []string `json:"trustedWorkspaces"`
	}
	if err := json.Unmarshal(before, &settings); err != nil {
		t.Fatal(err)
	}
	if settings.Model != "x" || !slices.Equal(settings.Paths, []string{filepath.Join(home, "target")}) {
		t.Fatalf("settings = %s", before)
	}
	canceled, cancel := context.WithCancel(context.Background())
	cancel()
	if err := d.PrepareWorkspace(canceled, "/cancelled"); err == nil {
		t.Fatal("cancellation ignored")
	}
	if !bytes.Equal(readAgyFile(t, path), before) {
		t.Fatal("cancellation wrote file")
	}
}

func mustJSON(t *testing.T, s string) []byte {
	t.Helper()
	b, err := json.Marshal(s)
	if err != nil {
		t.Fatal(err)
	}
	return b
}

func TestAgyConcurrentGrants(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	d := driver.NewAntigravityCLIDriver()
	var wg sync.WaitGroup
	errs := make(chan error, 20)
	for i := range 20 {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			errs <- d.PrepareWorkspace(context.Background(), filepath.Join(home, string(rune('a'+i))))
		}(i)
	}
	wg.Wait()
	close(errs)
	for err := range errs {
		if err != nil {
			t.Fatal(err)
		}
	}
	b, err := os.ReadFile(filepath.Join(home, ".gemini/antigravity-cli/settings.json"))
	if err != nil {
		t.Fatal(err)
	}
	var cfg struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if unmarshalErr := json.Unmarshal(b, &cfg); unmarshalErr != nil || len(cfg.Paths) != 20 {
		t.Fatalf("grants: %s %v", b, unmarshalErr)
	}
}

func TestAgyTrustUpdatesSettingsSymlinkTarget(t *testing.T) {
	home, path := agyFixture(t)
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	target := filepath.Join(home, "settings.json")
	if err := os.WriteFile(target, []byte(`{"trustedWorkspaces":[]}`), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink("../../settings.json", path); err != nil {
		t.Fatal(err)
	}
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(context.Background(), "/target"); err != nil {
		t.Fatal(err)
	}
	assertLinkAndPaths(t, path, target, []string{"/target"})
	if err := driver.RemoveWorkspaceTrust(context.Background(), "/target", []string{"agy"}); err != nil {
		t.Fatal(err)
	}
	assertLinkAndPaths(t, path, target, []string{})
}

func assertLinkAndPaths(t *testing.T, link, target string, want []string) {
	t.Helper()
	info, err := os.Lstat(link)
	if err != nil {
		t.Fatal(err)
	}
	if info.Mode()&os.ModeSymlink == 0 {
		t.Fatal("settings symlink replaced")
	}
	var settings struct {
		Paths []string `json:"trustedWorkspaces"`
	}
	if decodeErr := json.Unmarshal(readAgyFile(t, target), &settings); decodeErr != nil {
		t.Fatal(decodeErr)
	}
	if !slices.Equal(settings.Paths, want) {
		t.Fatalf("paths = %v, want %v", settings.Paths, want)
	}
}

func TestAgyTrustPreservesDanglingSymlink(t *testing.T) {
	home, path := agyFixture(t)
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(filepath.Join(home, "missing"), path); err != nil {
		t.Fatal(err)
	}
	if err := driver.NewAntigravityCLIDriver().PrepareWorkspace(context.Background(), "/target"); err == nil {
		t.Fatal("accepted dangling symlink")
	}
	info, err := os.Lstat(path)
	if err != nil {
		t.Fatal(err)
	}
	if info.Mode()&os.ModeSymlink == 0 {
		t.Fatal("settings symlink replaced")
	}
}
