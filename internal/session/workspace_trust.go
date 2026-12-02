package session

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/fsutil"
)

type workspaceTrustCapability interface{ WorkspaceTrustID() string }
type workspaceTrustRecord struct {
	WorkingDir  string   `json:"working_dir"`
	Drivers     []string `json:"drivers"`
	Reclaimable bool     `json:"reclaimable,omitempty"`
}

func (m *Manager) workspaceTrustPath(id string) (string, error) {
	if id == "" || id == "." || id == ".." || filepath.Base(id) != id {
		return "", errors.New("invalid session identity")
	}
	return filepath.Join(m.configDir, "workspace-trust", id+".json"), nil
}

//nolint:nilnil // A nil record explicitly denotes legacy sessions without tracking metadata.
func (m *Manager) readWorkspaceTrust(id, workingDir string) (*workspaceTrustRecord, error) {
	if _, err := savedTemporaryRoot(id, workingDir); err != nil {
		return nil, err
	}
	path, err := m.workspaceTrustPath(id)
	if err != nil {
		return nil, err
	}
	data, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	var record workspaceTrustRecord
	if decodeErr := json.Unmarshal(data, &record); decodeErr != nil {
		return nil, fmt.Errorf("invalid workspace trust record: %w", decodeErr)
	}
	normalized, pathErr := filepath.Abs(workingDir)
	if pathErr != nil {
		return nil, pathErr
	}
	recorded, pathErr := filepath.Abs(record.WorkingDir)
	if pathErr != nil || record.WorkingDir == "" || recorded != normalized || record.Drivers == nil {
		return nil, errors.New("invalid workspace trust record identity or drivers")
	}
	record.WorkingDir = normalized
	seen := make(map[string]bool)
	for _, id := range record.Drivers {
		if id == "" || seen[id] {
			return nil, errors.New("invalid workspace trust identifiers")
		}
		seen[id] = true
	}
	return &record, nil
}

func (m *Manager) writeWorkspaceTrust(id string, record workspaceTrustRecord) error {
	if _, err := savedTemporaryRoot(id, record.WorkingDir); err != nil {
		return err
	}
	normalized, err := filepath.Abs(record.WorkingDir)
	if err != nil {
		return err
	}
	record.WorkingDir = normalized
	path, err := m.workspaceTrustPath(id)
	if err != nil {
		return err
	}
	data, err := json.Marshal(record)
	if err != nil {
		return err
	}
	if mkdirErr := os.MkdirAll(filepath.Dir(path), 0700); mkdirErr != nil {
		return mkdirErr
	}
	const mode = 0600
	return fsutil.WriteFileAtomic(path, data, mode)
}

func (m *Manager) initializeWorkspaceTrust(id, workingDir string) error {
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil {
		return err
	}
	if record != nil {
		if len(record.Drivers) != 0 {
			return errors.New("workspace trust cleanup remains pending")
		}
		if record.Reclaimable {
			record.Reclaimable = false
			return m.writeWorkspaceTrust(id, *record)
		}
		return nil
	}
	return m.writeWorkspaceTrust(id, workspaceTrustRecord{WorkingDir: workingDir, Drivers: []string{}})
}

func (m *Manager) markWorkspaceTrust(id, workingDir string, temporary, isNew bool, d driver.AgentDriver) (string, error) {
	if !temporary {
		return "", nil
	}
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil {
		return "", err
	}
	if record == nil {
		// A new launch has not prepared trust yet, so it can safely restore
		// its empty intent record. Older activations retain legacy fallback.
		if !isNew {
			return "", nil
		}
		record = &workspaceTrustRecord{WorkingDir: workingDir, Drivers: []string{}}
		if writeErr := m.writeWorkspaceTrust(id, *record); writeErr != nil {
			return "", writeErr
		}
	}
	capability, ok := d.(workspaceTrustCapability)
	if !ok {
		return "", nil
	}
	idValue := capability.WorkspaceTrustID()
	if idValue == "" || slices.Contains(record.Drivers, idValue) {
		return "", nil
	}
	record.Drivers = append(record.Drivers, idValue)
	if writeErr := m.writeWorkspaceTrust(id, *record); writeErr != nil {
		return "", writeErr
	}
	return idValue, nil
}

func (m *Manager) unmarkWorkspaceTrust(id, workingDir, identifier string) error {
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil {
		return err
	}
	if record == nil {
		return errors.New("workspace trust record disappeared")
	}
	record.Drivers = slices.DeleteFunc(record.Drivers, func(item string) bool { return item == identifier })
	return m.writeWorkspaceTrust(id, *record)
}

func (m *Manager) removeTemporaryWorkspaceTrust(ctx context.Context, id, workingDir string) error {
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil {
		return err
	}
	var tracked []string
	if record != nil {
		tracked = record.Drivers
	}
	return m.cleanupTrackedWorkspaceTrust(ctx, id, workingDir, tracked)
}

// cleanupTrackedWorkspaceTrust uses the already selected handlers and retains
// an empty checkpoint until all remaining deletion effects complete.
func (m *Manager) cleanupTrackedWorkspaceTrust(ctx context.Context, id, workingDir string, tracked []string) error {
	if cleanupErr := driver.RemoveWorkspaceTrust(ctx, workingDir, tracked); cleanupErr != nil {
		return cleanupErr
	}
	return m.writeWorkspaceTrust(id, workspaceTrustRecord{WorkingDir: workingDir, Drivers: []string{}})
}

func (m *Manager) retireWorkspaceTrust(id string) error {
	path, err := m.workspaceTrustPath(id)
	if err != nil {
		return err
	}
	err = os.Remove(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	return err
}

// completeWorkspaceTrust records that all cleanup effects for this workspace finished.
func (m *Manager) completeWorkspaceTrust(id, workingDir string) error {
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil {
		return err
	}
	if record == nil {
		return errors.New("workspace trust checkpoint is missing")
	}
	if len(record.Drivers) != 0 {
		return errors.New("workspace trust cleanup remains pending")
	}
	record.Reclaimable = true
	return m.writeWorkspaceTrust(id, *record)
}

type trustDeletionInventory interface {
	ListDashboardDeletions() ([]config.DashboardDeletion, error)
	ListCardTombstones() ([]config.CardTombstone, error)
}

// reclaimWorkspaceTrustLocked runs under admission, so no new deletion intent
// can capture the workspace between checking durable references and unlinking it.
func (m *Manager) reclaimWorkspaceTrustLocked(id, workingDir string) error {
	record, err := m.readWorkspaceTrust(id, workingDir)
	if err != nil || record == nil {
		return err
	}
	if !record.Reclaimable || len(record.Drivers) != 0 {
		return nil
	}
	if m.sessionLoadErr != nil {
		// Startup already reports the incomplete inventory; leave this checkpoint for a later retry.
		return nil //nolint:nilerr // Reclamation is deferred, not a failure of the completed deletion.
	}
	if _, ok := m.sessions[id]; ok {
		return nil
	}
	if _, ok := m.launching[id]; ok {
		return nil
	}
	if m.hasPendingTrustReference(id) {
		return nil
	}
	inventory, ok := m.repo.(trustDeletionInventory)
	if !ok {
		return nil
	} // Without an inventory, retain evidence rather than guess.
	dashboards, err := inventory.ListDashboardDeletions()
	if err != nil {
		return err
	}
	if dashboardTrustReferenced(dashboards, id) {
		return nil
	}
	cards, err := inventory.ListCardTombstones()
	if err != nil {
		return err
	}
	if cardTrustReferenced(cards, id) {
		return nil
	}
	return m.retireWorkspaceTrust(id)
}

func (m *Manager) hasPendingTrustReference(id string) bool {
	for _, group := range m.pendingCardDetails {
		for _, item := range group {
			if item.SessionID == id {
				return true
			}
		}
	}
	return false
}

func dashboardTrustReferenced(manifests []config.DashboardDeletion, id string) bool {
	for _, manifest := range manifests {
		for _, item := range manifest.Sessions {
			if item.ID == id {
				return true
			}
		}
		for _, item := range manifest.Pending {
			if item.SessionID == id {
				return true
			}
		}
	}
	return false
}

func cardTrustReferenced(cards []config.CardTombstone, id string) bool {
	for _, card := range cards {
		if card.State != config.CardDeleting {
			continue
		}
		for _, item := range card.Pending {
			if item.SessionID == id {
				return true
			}
		}
	}
	return false
}

func (m *Manager) reclaimWorkspaceTrustByIDLocked(id string) error {
	path, err := m.workspaceTrustPath(id)
	if err != nil {
		return err
	}
	raw, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	var record workspaceTrustRecord
	if decodeErr := json.Unmarshal(raw, &record); decodeErr != nil {
		return decodeErr
	}
	if !record.Reclaimable {
		return nil
	}
	return m.reclaimWorkspaceTrustLocked(id, record.WorkingDir)
}

// RetireCompletedWorkspaceTrust reclaims a checkpoint once no live or durable consumer can replay it.
func (m *Manager) RetireCompletedWorkspaceTrust(id, workingDir string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.reclaimWorkspaceTrustLocked(id, workingDir)
}

// ReclaimCompletedWorkspaceTrust retries previously completed checkpoint retirements.
func (m *Manager) ReclaimCompletedWorkspaceTrust() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.sessionLoadErr != nil {
		return fmt.Errorf("cannot reclaim workspace trust while session loading is incomplete: %w", m.sessionLoadErr)
	}
	dir := filepath.Join(m.configDir, "workspace-trust")
	entries, err := os.ReadDir(dir)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	var errs []error
	for _, entry := range entries {
		if filepath.Ext(entry.Name()) != ".json" {
			continue
		}
		id := strings.TrimSuffix(entry.Name(), ".json")
		raw, readErr := os.ReadFile(filepath.Join(dir, entry.Name()))
		if readErr != nil {
			errs = append(errs, fmt.Errorf("read workspace trust checkpoint %q: %w", id, readErr))
			continue
		}
		var record workspaceTrustRecord
		if decodeErr := json.Unmarshal(raw, &record); decodeErr != nil {
			errs = append(errs, fmt.Errorf("parse workspace trust checkpoint %q: %w", id, decodeErr))
			continue
		}
		if !record.Reclaimable {
			continue
		}
		if cleanupErr := m.reclaimWorkspaceTrustLocked(id, record.WorkingDir); cleanupErr != nil {
			errs = append(errs, fmt.Errorf("reclaim workspace trust checkpoint %q: %w", id, cleanupErr))
		}
	}
	return errors.Join(errs...)
}

// ReclaimCompletedWorkspaceTrustBestEffort reports unrelated reclamation failures through the manager logger.
func (m *Manager) ReclaimCompletedWorkspaceTrustBestEffort() {
	if err := m.ReclaimCompletedWorkspaceTrust(); err != nil {
		m.logger.Warn("workspace trust checkpoint reclamation failed", "error", err)
	}
}
