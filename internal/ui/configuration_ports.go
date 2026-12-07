package ui

import (
	"context"

	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
)

type configurationPort interface {
	ReadMCPRows() ([]contracts.MCPRow, error)
	LoadMCPEditor(string) (contracts.MCPEditor, error)
	SaveMCP(contracts.MCPEditor) (contracts.MCPEditor, error)
	DeleteConfiguredMCP(string) error
	ReadSources(contracts.SourceKind) ([]contracts.SourceRow, error)
	MutateSource(context.Context, contracts.SourceMutation) contracts.SourceMutationResult
	SyncSources(context.Context, contracts.SourceKind) contracts.SourceSyncResult
	DefaultSettings() contracts.Settings
	ReadSettings() (contracts.Settings, error)
	SaveSettings(contracts.Settings) error
}

func (c *Coordinator) loadSettings() tea.Cmd {
	c.settingsLoading = true
	c.settingsRequest++
	service, request := c.configuration, c.settingsRequest
	return func() tea.Msg {
		settings, err := service.ReadSettings()
		return messages.SettingsLoadedMsg{Settings: settings, Err: err, Request: request}
	}
}

// mcpDeleter is captured by deletion commands before they leave the coordinator.
type mcpDeleter interface{ DeleteConfiguredMCP(string) error }

func deleteMCPCommand(service mcpDeleter, m messages.MCPDeleteRequestedMsg) tea.Cmd {
	return func() tea.Msg {
		if err := service.DeleteConfiguredMCP(m.MCPID); err != nil {
			return messages.ErrorMsg{Err: err}
		}
		return messages.MCPDeletedMsg(m)
	}
}

func deleteMCPFromManagerCommand(service mcpDeleter, id, dashboardID string, generation, request uint64) tea.Cmd {
	return func() tea.Msg {
		return messages.MCPManagerDeletedMsg{
			MCPID:       id,
			Err:         service.DeleteConfiguredMCP(id),
			DashboardID: dashboardID,
			Generation:  generation,
			Request:     request,
		}
	}
}

func (c *Coordinator) loadSettingsInventory() tea.Cmd {
	c.settingsInventoryRequest++
	service, dashboard, generation, visit, request := c.configuration, c.activeDashboard, c.viewGeneration, c.settingsVisit, c.settingsInventoryRequest
	return func() tea.Msg {
		read := func(kind contracts.SourceKind) contracts.ReadResult[[]contracts.SourceRow] {
			rows, err := service.ReadSources(kind)
			return contracts.ReadResult[[]contracts.SourceRow]{Attempted: true, Value: rows, Err: err}
		}
		m := messages.SettingsInventoryMsg{DashboardID: dashboard, Generation: generation, Visit: visit, Request: request}
		m.Puppets = read(contracts.SourcePuppets)
		m.Workspaces = read(contracts.SourceWorkspaces)
		m.Skills = read(contracts.SourceSkills)
		m.Personas = read(contracts.SourcePersonas)
		rows, err := service.ReadMCPRows()
		m.MCPs = contracts.ReadResult[[]contracts.MCPRow]{Attempted: true, Value: rows, Err: err}
		return m
	}
}

// refreshAfterMCPMutation also updates Settings after an operation outlives its manager visit.
func (c *Coordinator) refreshAfterMCPMutation() tea.Cmd {
	if c.currentView == ViewSettings {
		return tea.Batch(c.refreshDataSeeded(), c.loadSettingsInventory())
	}
	return c.refreshDataSeeded()
}
