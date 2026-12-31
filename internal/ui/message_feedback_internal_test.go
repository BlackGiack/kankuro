package ui

import (
	"strings"
	"testing"
	"time"

	tea "charm.land/bubbletea/v2"
	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/charmbracelet/x/ansi"
)

type feedbackPort struct{ events chan contracts.MessageEvent }

func (p feedbackPort) Schedule(contracts.MessageRequest) (contracts.MessageScheduleResult, error) {
	return contracts.MessageScheduleResult{}, nil
}
func (p feedbackPort) Events() <-chan contracts.MessageEvent { return p.events }

func TestDeliveryFeedbackFitsMinimumDashboard(t *testing.T) {
	c, _, _, id := newInlineRenameCoordinator(t)
	c.Update(tea.WindowSizeMsg{Width: 80, Height: 24})
	events := make(chan contracts.MessageEvent, 1)
	c.messaging = feedbackPort{events}
	events <- contracts.MessageEvent{DashboardID: c.activeDashboard, SessionID: id, Message: "message submitted"}
	c.Update(tickMsg{})
	rendered := ansi.Strip(c.View())
	lines := strings.Split(rendered, "\n")
	if len(lines) > 24 {
		t.Fatalf("dashboard has %d rows: %s", len(lines), rendered)
	}
	if !strings.Contains(rendered, "message submitted") || !strings.Contains(rendered, "m=Message") ||
		!strings.Contains(rendered, "q=Quit") {
		t.Fatalf("feedback or shortcuts missing: %s", rendered)
	}
}

func TestDeliveryFeedbackExpiresAfterLatestResult(t *testing.T) {
	c, dashboard, _, id := newInlineRenameCoordinator(t)
	c.Update(tea.WindowSizeMsg{Width: 80, Height: 24})
	height := dashboard.Height
	events := make(chan contracts.MessageEvent, 1)
	c.messaging = feedbackPort{events}
	start := time.Now()
	events <- contracts.MessageEvent{DashboardID: c.activeDashboard, SessionID: id, Message: "first submission"}
	c.Update(tickMsg(start))

	later := start.Add(4 * time.Second)
	events <- contracts.MessageEvent{DashboardID: c.activeDashboard, SessionID: id, Message: "second submission"}
	c.Update(tickMsg(later))
	c.Update(tickMsg(start.Add(8 * time.Second)))
	if !strings.Contains(c.View(), "second submission") || dashboard.Height != height-1 {
		t.Fatal("an earlier result's expiry cleared the newer feedback")
	}

	c.Update(tickMsg(start.Add(12 * time.Second)))
	if strings.Contains(c.View(), "second submission") || dashboard.Height != height {
		t.Fatal("expired feedback still occupies the dashboard")
	}
}

func TestDeliveryFeedbackClearsOnDashboardExit(t *testing.T) {
	for _, destination := range []string{"MCP manager", "dashboard list"} {
		t.Run(destination, func(t *testing.T) {
			c, _, _, id := newInlineRenameCoordinator(t)
			events := make(chan contracts.MessageEvent, 1)
			c.messaging = feedbackPort{events}
			dashboardID := c.activeDashboard
			events <- contracts.MessageEvent{DashboardID: dashboardID, SessionID: id, Message: "message submitted"}
			c.Update(tickMsg(time.Now()))
			if !strings.Contains(c.View(), "message submitted") {
				t.Fatal("delivery feedback was never shown")
			}

			if destination == "MCP manager" {
				c.Update(messages.ScopedNavigateMsg{View: messages.ViewMCPManager, DashboardID: dashboardID, Generation: c.viewGeneration})
				c.Update(messages.NavigateBackMsg{})
			} else {
				c.Update(messages.DashboardListRequestedMsg{DashboardID: dashboardID, Generation: c.viewGeneration})
				c.Update(
					messages.DashboardOpenRequestedMsg{
						DashboardID:    dashboardID,
						DashboardState: contracts.DashboardActive,
						Generation:     c.viewGeneration,
					},
				)
			}
			if c.currentView != ViewDashboard || strings.Contains(c.View(), "message submitted") {
				t.Fatal("delivery feedback returned with the dashboard")
			}
		})
	}
}
