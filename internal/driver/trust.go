package driver

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"github.com/pelletier/go-toml/v2"
)

// trustConfigMu serializes updates within this process. Independent Kankuro
// processes and other CLI config writers are not covered by this lock.
//
//nolint:gochecknoglobals // One lock coordinates trust writes across all driver instances.
var trustConfigMu sync.Mutex

func (d *GenericCLIDriver) PrepareWorkspace(ctx context.Context, _ string) error {
	return ctx.Err()
}

const (
	codexTrustID  = "codex"
	claudeTrustID = "claude"
	agyTrustID    = "agy"
)

func (d *CodexCLIDriver) WorkspaceTrustID() string       { return codexTrustID }
func (d *ClaudeCodeDriver) WorkspaceTrustID() string     { return claudeTrustID }
func (d *AntigravityCLIDriver) WorkspaceTrustID() string { return agyTrustID }

// ErrWorkspaceTrustNotWritten identifies a preparation failure before any settings write.
var ErrWorkspaceTrustNotWritten = errors.New("workspace trust was not written")

var errTrustWriteUncertain = errors.New("trust write outcome uncertain")

func prepareTrust(ctx context.Context, workingDir, path string, update func([]byte, string, bool) ([]byte, error)) error {
	err := updateTrust(ctx, workingDir, path, update, false)
	if err != nil && !errors.Is(err, errTrustWriteUncertain) {
		return errors.Join(ErrWorkspaceTrustNotWritten, err)
	}
	return err
}
func (d *CodexCLIDriver) PrepareWorkspace(ctx context.Context, workingDir string) error {
	return prepareTrust(ctx, workingDir, ".codex/config.toml", updateCodexTrust)
}
func (d *ClaudeCodeDriver) PrepareWorkspace(ctx context.Context, workingDir string) error {
	return prepareTrust(ctx, workingDir, ".claude.json", updateClaudeTrust)
}
func (d *AntigravityCLIDriver) PrepareWorkspace(ctx context.Context, workingDir string) error {
	return prepareTrust(ctx, workingDir, ".gemini/antigravity-cli/settings.json", updateAgyTrust)
}

// RemoveWorkspaceTrust removes tracked grants. A nil set represents legacy
// sessions and attempts every supported handler; an empty set runs none.
func RemoveWorkspaceTrust(ctx context.Context, workingDir string, tracked []string) error {
	if workingDir == "" {
		return errors.New("workspace path is empty")
	}
	if tracked == nil {
		tracked = []string{codexTrustID, claudeTrustID, agyTrustID}
	}
	var errs []error
	for _, id := range tracked {
		var path string
		var update func([]byte, string, bool) ([]byte, error)
		switch id {
		case codexTrustID:
			path, update = ".codex/config.toml", updateCodexTrust
		case claudeTrustID:
			path, update = ".claude.json", updateClaudeTrust
		case agyTrustID:
			path, update = ".gemini/antigravity-cli/settings.json", updateAgyTrust
		default:
			errs = append(errs, fmt.Errorf("unknown workspace trust identifier %q", id))
			continue
		}
		if err := updateTrust(ctx, workingDir, path, update, true); err != nil {
			errs = append(errs, err)
		}
	}
	return errors.Join(errs...)
}

func updateTrust(ctx context.Context, workingDir, configPath string, update func([]byte, string, bool) ([]byte, error), remove bool) error {
	home, err := os.UserHomeDir()
	if err != nil {
		return fmt.Errorf("resolve home directory: %w", err)
	}
	if workingDir == "~" {
		workingDir = home
	} else if strings.HasPrefix(workingDir, "~/") {
		workingDir = filepath.Join(home, workingDir[2:])
	}
	workingDir, err = filepath.Abs(workingDir)
	if err != nil {
		return fmt.Errorf("resolve workspace path: %w", err)
	}
	path := filepath.Join(home, configPath)
	trustConfigMu.Lock()
	defer trustConfigMu.Unlock()
	if ctxErr := ctx.Err(); ctxErr != nil {
		return ctxErr
	}
	if configPath == ".gemini/antigravity-cli/settings.json" {
		path, err = resolveAgySettingsPath(path)
		if err != nil {
			return err
		}
	}
	data, err := os.ReadFile(path)
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		return fmt.Errorf("read trust configuration %s: %w", path, err)
	}
	if remove && errors.Is(err, os.ErrNotExist) {
		return nil
	}
	result, err := update(data, workingDir, remove)
	if err != nil {
		return fmt.Errorf("update trust configuration %s: %w", path, err)
	}
	if result == nil {
		return nil
	}
	if ctxErr := ctx.Err(); ctxErr != nil {
		return ctxErr
	}
	if writeErr := atomicTrustWrite(path, result); writeErr != nil {
		return fmt.Errorf("write trust configuration %s: %w", path, writeErr)
	}
	return nil
}

func resolveAgySettingsPath(path string) (string, error) {
	info, err := os.Lstat(path)
	if errors.Is(err, os.ErrNotExist) {
		return path, nil
	}
	if err != nil {
		return "", fmt.Errorf("inspect trust configuration %s: %w", path, err)
	}
	if info.Mode()&os.ModeSymlink == 0 {
		return path, nil
	}
	resolved, err := filepath.EvalSymlinks(path)
	if err != nil {
		return "", fmt.Errorf("resolve trust configuration %s: %w", path, err)
	}
	return resolved, nil
}

//nolint:gocognit // Validate and preserve the complete configuration while updating one entry.
func updateCodexTrust(data []byte, workspace string, remove bool) ([]byte, error) {
	var cfg map[string]any
	if len(data) > 0 {
		if err := toml.Unmarshal(data, &cfg); err != nil {
			return nil, fmt.Errorf("invalid TOML: %w", err)
		}
	}
	if cfg == nil {
		cfg = make(map[string]any)
	}
	projects, ok := cfg["projects"].(map[string]any)
	if !ok && cfg["projects"] != nil {
		return nil, errors.New("projects must be a table")
	}
	if projects == nil && remove {
		return nil, nil
	}
	if projects == nil {
		projects = make(map[string]any)
		cfg["projects"] = projects
	}
	project, ok := projects[workspace].(map[string]any)
	if !ok && projects[workspace] != nil {
		return nil, errors.New("workspace project must be a table")
	}
	if project == nil && remove {
		return nil, nil
	}
	if project == nil {
		project = make(map[string]any)
		projects[workspace] = project
	}
	if remove {
		if level, exists := project["trust_level"]; !exists {
			return nil, nil
		} else if _, isString := level.(string); !isString {
			return nil, errors.New("trust_level must be a string")
		}
		delete(project, "trust_level")
		if len(project) == 0 {
			delete(projects, workspace)
		}
		return toml.Marshal(cfg)
	}
	if level, exists := project["trust_level"]; exists {
		if _, isString := level.(string); !isString {
			return nil, errors.New("trust_level must be a string")
		}
		if level == "trusted" {
			return nil, nil
		}
	}
	project["trust_level"] = "trusted"
	return toml.Marshal(cfg)
}

// updateClaudeTrust modifies only the exact project's trust flag. RawMessage
// preserves unrelated JSON values, including numbers outside float64 precision.
//
//nolint:gocognit // Preserve and validate each nested object without changing unrelated values.
func updateClaudeTrust(data []byte, workspace string, remove bool) ([]byte, error) {
	cfg := make(map[string]json.RawMessage)
	if data != nil {
		var err error
		cfg, err = trustJSONObject(data, "configuration")
		if err != nil {
			return nil, err
		}
	}
	projects := make(map[string]json.RawMessage)
	if raw, exists := cfg["projects"]; exists {
		var err error
		projects, err = trustJSONObject(raw, "projects")
		if err != nil {
			return nil, err
		}
	} else if remove {
		return nil, nil
	}
	project := make(map[string]json.RawMessage)
	if raw, exists := projects[workspace]; exists {
		var err error
		project, err = trustJSONObject(raw, "workspace project")
		if err != nil {
			return nil, err
		}
	} else if remove {
		return nil, nil
	}
	if raw, exists := project["hasTrustDialogAccepted"]; exists {
		flag := strings.TrimSpace(string(raw))
		if flag != "true" && flag != "false" {
			return nil, errors.New("hasTrustDialogAccepted must be a boolean")
		}
		if !remove && flag == "true" {
			return nil, nil
		}
	} else if remove {
		return nil, nil
	}
	if remove {
		delete(project, "hasTrustDialogAccepted")
	} else {
		project["hasTrustDialogAccepted"] = json.RawMessage("true")
	}
	encodedProject, err := json.Marshal(project)
	if err != nil {
		return nil, err
	}
	projects[workspace] = encodedProject
	encodedProjects, err := json.Marshal(projects)
	if err != nil {
		return nil, err
	}
	cfg["projects"] = encodedProjects
	return json.MarshalIndent(cfg, "", "  ")
}

func updateAgyTrust(data []byte, workspace string, remove bool) ([]byte, error) {
	cfg := make(map[string]json.RawMessage)
	if data != nil {
		var err error
		cfg, err = trustJSONObject(data, "configuration")
		if err != nil {
			return nil, err
		}
	}
	var entries []json.RawMessage
	if raw, exists := cfg["trustedWorkspaces"]; exists {
		if err := json.Unmarshal(raw, &entries); err != nil || entries == nil {
			return nil, errors.New("trustedWorkspaces must be an array of strings")
		}
	} else if remove {
		return nil, nil
	}
	paths := make([]string, 0, len(entries)+1)
	found := false
	for _, entry := range entries {
		var path string
		if string(entry) == "null" || json.Unmarshal(entry, &path) != nil {
			return nil, errors.New("trustedWorkspaces must be an array of strings")
		}
		if path == workspace {
			found = true
			if remove {
				continue
			}
		}
		paths = append(paths, path)
	}
	if found == !remove {
		return nil, nil
	}
	if !remove {
		paths = append(paths, workspace)
	}
	encoded, err := json.Marshal(paths)
	if err != nil {
		return nil, err
	}
	cfg["trustedWorkspaces"] = encoded
	return json.MarshalIndent(cfg, "", "  ")
}

func trustJSONObject(data []byte, name string) (map[string]json.RawMessage, error) {
	var object map[string]json.RawMessage
	if err := json.Unmarshal(data, &object); err != nil || object == nil {
		return nil, fmt.Errorf("%s must be a valid JSON object", name)
	}
	return object, nil
}

func atomicTrustWrite(path string, data []byte) (err error) {
	if err = os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return err
	}
	mode := os.FileMode(0o600) //nolint:mnd // Private configuration for a newly created file.
	if info, statErr := os.Stat(path); statErr == nil {
		mode = info.Mode().Perm()
	} else if !errors.Is(statErr, os.ErrNotExist) {
		return statErr
	}
	f, err := os.CreateTemp(filepath.Dir(path), ".kankuro-trust-*")
	if err != nil {
		return err
	}
	tempName := f.Name()
	defer os.Remove(tempName)
	defer func() {
		if f != nil {
			err = errors.Join(err, f.Close())
		}
	}()
	if err = f.Chmod(mode); err != nil {
		return err
	}
	if _, err = f.Write(data); err != nil {
		return err
	}
	if err = f.Sync(); err != nil {
		return err
	}
	if err = f.Close(); err != nil {
		f = nil
		return err
	}
	f = nil
	if renameErr := os.Rename(tempName, path); renameErr != nil {
		return fmt.Errorf("%w: %w", errTrustWriteUncertain, renameErr)
	}
	return nil
}
