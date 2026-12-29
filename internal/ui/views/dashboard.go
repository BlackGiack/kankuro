package views

import (
	"errors"
	"fmt"
	"strings"
	"unicode"

	"charm.land/bubbles/v2/textinput"
	"charm.land/bubbles/v2/viewport"
	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/component"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/messages"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/styles"
)

// Pane identifiers.
type Pane int

// UI constants.
const (
	cardsListPadding       = 2
	renameInputMaxWidth    = 56
	renameModalChromeWidth = 4
)

const (
	PaneCards Pane = iota
	PaneSessions
)

// SearchState holds search/filter state.
type SearchState struct {
	CardsQuery    string
	SessionsQuery string
	IsActive      bool
}

// PendingAction holds pending modal actions.
type PendingAction struct {
	Code      string // "delete-session", "delete-card", "switch"
	SessionID string
	CardID    string
}

// DashboardCallbacks defines callbacks for dashboard actions.
type DashboardCallbacks struct {
	OnBack          func() tea.Cmd
	OnEditCard      func(cardID string) tea.Cmd
	OnDuplicateCard func(cardID string) tea.Cmd
	OnRenameSession func(sessionID, name string) tea.Cmd

	OnLaunchCard func(cardID string) tea.Cmd

	OnAttach   func(sessionID string) tea.Cmd
	OnRelaunch func(sessionID string) tea.Cmd
	OnKill     func(sessionID string) (tea.Cmd, error)
	OnRemove   func(sessionID string) (tea.Cmd, error)

	OnDeleteCard          func(cardID string) (tea.Cmd, error)
	OnConfirmCardDeletion func(cardID, token string, foreignConfirmed bool) tea.Cmd
	OnRetryCardDeletion   func(cardID string) tea.Cmd
	OnOpenMCP             func() tea.Cmd
	OnMessageSession      func(sessionID, activationID, name string) tea.Cmd
	OnOpenWorkspaces      func() tea.Cmd
	OnOpenSettings        func() tea.Cmd
	OnOpenCardEditor      func() tea.Cmd
	OnLaunchIDE           func(sessionID string) tea.Cmd
	OnLaunchTerminal      func(sessionID string) tea.Cmd
}

// Dashboard is the main composite view showing cards, center, and sessions.
const (
	cardImpactMargin    = 8
	cardImpactMaxWidth  = 72
	cardImpactMaxHeight = 12
)

type Dashboard struct {
	component.Base

	cardList    *components.CardList
	sessionList *components.SessionList
	center      *components.SessionCenter

	deleteModal     *components.Modal
	renameModal     *components.Modal
	renameInput     textinput.Model
	renameSessionID string
	renamePending   bool
	renameErr       error

	focusedPane Pane
	search      SearchState
	pending     PendingAction

	callbacks             DashboardCallbacks
	dashboardName         string
	dashboardID           string
	dashboardGeneration   uint64
	pendingFocusSessionID string
	pendingFocusName      string
	pendingFocusWaitName  bool
	cardImpactOpen        bool
	cardResultOpen        bool
	cardImpactID          string
	cardImpactToken       string
	cardImpactViewport    viewport.Model

	cardRows        []models.CardRow
	sessionRows     []models.SessionRow
	inventory       contracts.DashboardInventory
	inventoryLoaded bool
	displayChoices  contracts.DisplayChoices

	// Layout (computed from size)
	cardsWidth    int
	sessionsWidth int
	centerWidth   int
	contentHeight int
}

// NewDashboard creates a new dashboard view.
func NewDashboard(callbacks DashboardCallbacks) *Dashboard {
	center := components.NewSessionCenter()

	deleteModal := components.NewModal("Confirm Delete")
	renameModal := components.NewModal("Rename Session")
	renameInput := textinput.New()
	renameInput.Placeholder = "Session name"
	renameInput.SetWidth(defaultInputWidth)

	d := &Dashboard{
		cardList:    nil,
		sessionList: nil,
		center:      center,
		deleteModal: deleteModal,
		renameModal: renameModal,
		renameInput: renameInput,
		focusedPane: PaneCards,
		callbacks:   callbacks,
	}

	d.cardList = components.NewCardList(components.CardListCallbacks{})

	d.sessionList = components.NewSessionList(components.SessionListCallbacks{
		OnSelect: func(_ models.SessionRow) tea.Cmd {
			return nil
		},
		OnAttach: func(_ string) {
			// Parent handles via message
		},
		OnKill:   func(_ string) {},
		OnDelete: func(_ string) {},
		OnSwitch: func(_ string) {},
		OnSelection: func(sessionID string) tea.Cmd {
			return func() tea.Msg {
				return messages.SessionSelectedMsg{SessionID: sessionID}
			}
		},
	})

	return d
}

// SetDashboardName updates the human-visible dashboard heading.
func (d *Dashboard) SetDashboardName(name string) { d.dashboardName = name }

// SetDashboardScope tags navigation commands with the originating view.
func (d *Dashboard) SetDashboardScope(id string, generation uint64) {
	if d.dashboardID != id || d.dashboardGeneration != generation {
		d.closeRename()
	}
	if d.dashboardID != id {
		d.pendingFocusSessionID = ""
		d.pendingFocusName = ""
		d.pendingFocusWaitName = false
	}
	d.dashboardID, d.dashboardGeneration = id, generation
}

// CompleteRename applies only the result for the currently pending target.
func (d *Dashboard) CompleteRename(sessionID string, err error) bool {
	if !d.renameModal.IsOpen() || !d.renamePending || d.renameSessionID != sessionID {
		return false
	}
	d.renamePending = false
	d.renameErr = err
	if err == nil {
		d.closeRename()
	}
	return true
}

func (d *Dashboard) closeRename() {
	d.renameModal.Close()
	d.renameSessionID = ""
	d.renamePending = false
	d.renameErr = nil
}

// FocusSession selects a launched session once it is present in the dashboard data.
func (d *Dashboard) FocusSession(sessionID string) {
	if sessionID == "" {
		return
	}
	d.pendingFocusSessionID = sessionID
	d.pendingFocusName = ""
	d.pendingFocusWaitName = false
	d.applyPendingSessionFocus()
}

// FocusSessionAfterRename waits until session data reflects the confirmed name.
func (d *Dashboard) FocusSessionAfterRename(sessionID, name string) {
	if sessionID == "" {
		return
	}
	d.pendingFocusSessionID = sessionID
	d.pendingFocusName = name
	d.pendingFocusWaitName = true
	d.applyPendingSessionFocus()
}

func (d *Dashboard) applyPendingSessionFocus() {
	if d.pendingFocusSessionID == "" {
		return
	}
	for _, sess := range d.sessionRows {
		if sess.ID != d.pendingFocusSessionID {
			continue
		}
		if d.pendingFocusWaitName && sess.Name != d.pendingFocusName {
			return
		}
		if !matchesSessionQuery(sess, d.search.SessionsQuery) {
			d.search.SessionsQuery = ""
			d.sessionList.SetSearchQuery("")
		}
		d.sessionList.SetSelectedByID(sess.ID)
		selected, ok := d.sessionList.Selected()
		if !ok || selected.ID != sess.ID {
			return
		}
		d.focusedPane = PaneSessions
		d.pendingFocusSessionID = ""
		d.pendingFocusName = ""
		d.pendingFocusWaitName = false
		d.syncCenterSelection()
		return
	}
}

func matchesSessionQuery(sess models.SessionRow, query string) bool {
	query = strings.ToLower(query)
	return query == "" || strings.Contains(strings.ToLower(sess.Name), query) ||
		strings.Contains(strings.ToLower(sess.CardID), query)
}

// ShowCardDeletionImpact requires explicit confirmation of foreign references.
func (d *Dashboard) ShowCardDeletionImpact(cardID, token string, summary []string) {
	d.cardImpactID, d.cardImpactToken, d.cardImpactOpen = cardID, token, true
	d.cardImpactViewport = viewport.New()
	d.cardImpactViewport.SetWidth(max(1, min(d.Width-cardImpactMargin, cardImpactMaxWidth)))
	d.cardImpactViewport.SetHeight(max(1, min(d.Height-cardImpactMargin, cardImpactMaxHeight)))
	lines := make([]string, 0, len(summary))
	for _, line := range summary {
		lines = append(lines, components.DisplayText(line))
	}
	d.cardImpactViewport.SetContent(strings.Join(lines, "\n"))
}

// ShowCardDeletionResult displays an execution result without offering confirmation.
func (d *Dashboard) ShowCardDeletionResult(lines []string) {
	d.cardImpactOpen = false
	d.cardResultOpen = true
	d.cardImpactViewport = viewport.New()
	d.cardImpactViewport.SetWidth(max(1, min(d.Width-cardImpactMargin, cardImpactMaxWidth)))
	d.cardImpactViewport.SetHeight(max(1, min(d.Height-cardImpactMargin, cardImpactMaxHeight)))
	safe := make([]string, 0, len(lines))
	for _, line := range lines {
		safe = append(safe, components.DisplayText(line))
	}
	d.cardImpactViewport.SetContent(strings.Join(safe, "\n"))
}

// CancelCardDeletionImpact discards a confirmation belonging to a past visit.
func (d *Dashboard) CancelCardDeletionImpact() {
	d.cardImpactOpen = false
	d.cardResultOpen = false
	d.cardImpactID = ""
	d.cardImpactToken = ""
}

func (d *Dashboard) updateCardImpact(msg tea.Msg) (component.Model, tea.Cmd) {
	if key, ok := msg.(tea.KeyPressMsg); ok {
		if key.Code == tea.KeyEsc {
			d.cardImpactOpen = false
			return d, nil
		}
		if key.Code == tea.KeyEnter {
			id, token := d.cardImpactID, d.cardImpactToken
			d.cardImpactOpen = false
			if d.callbacks.OnConfirmCardDeletion != nil {
				return d, d.callbacks.OnConfirmCardDeletion(id, token, true)
			}
			return d, nil
		}
	}
	var cmd tea.Cmd
	d.cardImpactViewport, cmd = d.cardImpactViewport.Update(msg)
	return d, cmd
}

// SetInventory applies whichever focused reads succeeded. A failed read leaves
// its previous cache intact; a non-nil empty result clears that cache.
func (d *Dashboard) SetInventory(
	inventory contracts.ReadResult[contracts.DashboardInventory],
	choices contracts.DisplayChoicesResult,
) {
	changed := false
	if inventory.Attempted && inventory.Err == nil {
		owned := inventory.Value
		owned.Cards = append([]contracts.CardSummary(nil), inventory.Value.Cards...)
		owned.Sessions = append([]contracts.SessionSummary(nil), inventory.Value.Sessions...)
		for i := range owned.Cards {
			owned.Cards[i].SkillIDs = append([]string(nil), inventory.Value.Cards[i].SkillIDs...)
			owned.Cards[i].PersonaIDs = append([]string(nil), inventory.Value.Cards[i].PersonaIDs...)
		}
		d.inventory = owned
		d.inventoryLoaded = true
		changed = true
	}
	if choices.Skills.Attempted && choices.Skills.Err == nil {
		d.displayChoices.Skills = append([]contracts.NamedChoice(nil), choices.Skills.Value...)
		changed = true
	}
	if choices.Personas.Attempted && choices.Personas.Err == nil {
		d.displayChoices.Personas = append([]contracts.NamedChoice(nil), choices.Personas.Value...)
		changed = true
	}
	if choices.Puppets.Attempted && choices.Puppets.Err == nil {
		d.displayChoices.Puppets = append([]contracts.PuppetChoice(nil), choices.Puppets.Value...)
		for i := range d.displayChoices.Puppets {
			d.displayChoices.Puppets[i].Lines = append([]string(nil), choices.Puppets.Value[i].Lines...)
			d.displayChoices.Puppets[i].Raster = choices.Puppets.Value[i].Raster.Clone()
		}
		changed = true
	}
	if !changed || !d.inventoryLoaded {
		return
	}
	d.cardRows = models.CardRows(d.inventory.Cards, d.displayChoices)
	d.sessionRows = models.SessionRows(d.inventory.Sessions, d.inventory.Cards, d.displayChoices)
	d.cardList.SetRows(d.cardRows)
	d.sessionList.SetRows(d.sessionRows)
	d.applyPendingSessionFocus()
	d.syncCenterSelection()
}

// SetCenterData applies a detached snapshot for the selected session.
func (d *Dashboard) SetCenterData(data models.SessionCenterData) { d.center.SetData(data) }
func (d *Dashboard) CenterReportLimit() int                      { return d.center.ReportLimit() }

func (d *Dashboard) CenterSessionID() string {
	return d.center.SessionID()
}

func (d *Dashboard) syncCenterSelection() {
	// If there are no sessions at all, clear center.
	if len(d.sessionRows) == 0 {
		d.center.Clear()
		return
	}

	// Check if current center session still exists
	currentStillExists := false
	var currentSession *models.SessionRow
	if d.center.SessionID() != "" {
		for i := range d.sessionRows {
			if d.sessionRows[i].ID == d.center.SessionID() {
				currentStillExists = true
				currentSession = &d.sessionRows[i]
				break
			}
		}
	}

	// If we are NOT in sessions pane AND current center still exists, just refresh it.
	if d.focusedPane != PaneSessions && currentStillExists {
		d.center.SetSession(currentSession)
		return
	}

	// Otherwise, try to follow selection.
	selected, ok := d.sessionList.Selected()
	if !ok {
		if len(d.sessionRows) == 0 {
			d.center.Clear()
			return
		}
		currentSession = &d.sessionRows[0]
	} else {
		for index := range d.sessionRows {
			if d.sessionRows[index].ID == selected.ID {
				currentSession = &d.sessionRows[index]
				break
			}
		}
	}
	if currentSession == nil {
		d.center.Clear()
		return
	}
	d.center.SetSession(currentSession)
}

// FocusedPane returns the currently focused pane.
func (d *Dashboard) FocusedPane() Pane {
	return d.focusedPane
}

// Cards returns the underlying cards.
func (d *Dashboard) Cards() []models.CardRow {
	return d.cardList.Cards()
}

// Sessions returns the underlying sessions.
func (d *Dashboard) Sessions() []models.SessionRow {
	return d.sessionList.Sessions()
}

// TogglePane switches between cards and sessions.
func (d *Dashboard) TogglePane() {
	d.togglePane()
}

// Search returns the current search state.
func (d *Dashboard) Search() SearchState {
	return d.search
}

// DeleteModal returns the delete confirmation modal.
func (d *Dashboard) DeleteModal() *components.Modal {
	return d.deleteModal
}

// SessionList returns the session list component.
func (d *Dashboard) SessionList() *components.SessionList {
	return d.sessionList
}

// Center returns the session center component.
func (d *Dashboard) Center() *components.SessionCenter {
	return d.center
}

// SyncCenterSelection synchronizes center with selection.
func (d *Dashboard) SyncCenterSelection() {
	d.syncCenterSelection()
}

// CardsWidth returns the width of the cards pane.
func (d *Dashboard) CardsWidth() int {
	return d.cardsWidth
}

// CenterWidth returns the width of the center pane.
func (d *Dashboard) CenterWidth() int {
	return d.centerWidth
}

// Init initializes the dashboard.
func (d *Dashboard) Init() tea.Cmd {
	return tea.Batch(
		disableKittyProtocolCmd,
		d.cardList.Init(),
		d.sessionList.Init(),
		d.center.Init(),
	)
}

// disableKittyProtocolCmd disables the Kitty keyboard protocol when control
// returns to the Kankuro dashboard (e.g. on startup, or navigating back from
// another view). This used to run unconditionally from View() - a pure
// render function Bubble Tea may call arbitrarily often - which fought the
// renderer's own output on every frame. Emitting it once as a tea.Cmd from
// Init() (the transition point) keeps the same effect without the render-time
// side effect. See also the attach->detach transition in app/attach.go, which
// needs the same sequence for the same reason.
func disableKittyProtocolCmd() tea.Msg {
	fmt.Print("\x1b[=0u") //nolint:forbidigo // disable kitty protocol on dashboard transition, not on every render
	return nil
}

// Update handles messages.
func (d *Dashboard) Update(msg tea.Msg) (component.Model, tea.Cmd) {
	if d.cardResultOpen {
		if key, ok := msg.(tea.KeyPressMsg); ok && (key.Code == tea.KeyEsc || key.Code == tea.KeyEnter) {
			d.cardResultOpen = false
			return d, nil
		}
		var cmd tea.Cmd
		d.cardImpactViewport, cmd = d.cardImpactViewport.Update(msg)
		return d, cmd
	}
	if d.cardImpactOpen {
		return d.updateCardImpact(msg)
	}
	if d.renameModal.IsOpen() {
		return d.updateRename(msg)
	}
	// Handle modals first
	if d.deleteModal.IsOpen() {
		return d.updateDeleteModal(msg)
	}

	// Handle key events
	if keyMsg, ok := msg.(tea.KeyPressMsg); ok {
		if cmd, handled := d.handleKey(keyMsg); handled {
			return d, cmd
		}
	}

	// Route to focused pane
	return d.updateFocusedPane(msg)
}

// handleKey processes global dashboard key events.
func (d *Dashboard) handleKey(keyMsg tea.KeyPressMsg) (tea.Cmd, bool) {
	// Handle search input
	if handled := d.handleSearch(keyMsg); handled {
		return nil, true
	}

	if keyMsg.String() == "ctrl+c" {
		return tea.Quit, true
	}

	switch keyMsg.Code {
	case tea.KeyEsc:
		if d.callbacks.OnBack != nil {
			return d.callbacks.OnBack(), true
		}
		return nil, true
	case tea.KeyTab:
		d.togglePane()
		return nil, true
	case tea.KeyEnter:
		return d.handleEnter()
	case tea.KeyBackspace, tea.KeyDelete:
		return d.handleDelete()
	}

	if keyMsg.String() == keyShiftTab || keyMsg.Code == tea.KeyLeft || keyMsg.Code == tea.KeyRight {
		d.togglePane()
		return nil, true
	}

	return d.handleTextKey(keyMsg)
}

func (d *Dashboard) handleTextKey(keyMsg tea.KeyPressMsg) (tea.Cmd, bool) {
	if len(keyMsg.Text) > 0 {
		switch keyMsg.String() {
		case "q":
			return tea.Quit, true
		case "n":
			return d.handleNewCard()
		case "d":
			return d.handleDuplicateCard()
		case "e":
			return d.handleEdit()
		case "M":
			return d.handleOpenMCP()
		case "m":
			if row, ok := d.sessionList.Selected(); d.focusedPane == PaneSessions && ok &&
				(row.Status == "running" || row.Status == "waiting") &&
				row.ActivationID != "" &&
				d.callbacks.OnMessageSession != nil {
				return d.callbacks.OnMessageSession(row.ID, row.ActivationID, row.Name), true
			}
			return nil, true
		case "w":
			return d.handleOpenWorkspaces()
		case "c":
			return d.handleOpenSettings()
		case "o":
			return d.handleLaunchSession(d.callbacks.OnLaunchIDE, sessionIDEAvailability)
		case "t":
			return d.handleLaunchSession(d.callbacks.OnLaunchTerminal, sessionTerminalAvailability)
		case "a":
			return d.handleAttach()
		case "x":
			return d.handleKill()
		case "s":
			return d.handleSwitch()
		case "r":
			if card, ok := d.cardList.Selected(); d.focusedPane == PaneCards && ok && card.Retry.Enabled &&
				d.callbacks.OnRetryCardDeletion != nil {
				return d.callbacks.OnRetryCardDeletion(card.ID), true
			}
		}
	}

	return nil, false
}

func (d *Dashboard) handleNewCard() (tea.Cmd, bool) {
	if d.callbacks.OnOpenCardEditor != nil {
		return d.callbacks.OnOpenCardEditor(), true
	}
	return nil, true
}

func (d *Dashboard) handleDuplicateCard() (tea.Cmd, bool) {
	if cardID, ok := d.duplicableCard(); ok && d.callbacks.OnDuplicateCard != nil {
		return d.callbacks.OnDuplicateCard(cardID), true
	}
	return nil, true
}

func (d *Dashboard) duplicableCard() (string, bool) {
	if d.focusedPane != PaneCards {
		return "", false
	}
	card, ok := d.cardList.Selected()
	if !ok || !card.Inspect.Enabled {
		return "", false
	}
	return card.ID, true
}

func (d *Dashboard) handleEdit() (tea.Cmd, bool) {
	//nolint:nestif // Card deletion has separate ownership and confirmation paths.
	if d.focusedPane == PaneCards {
		if card, ok := d.cardList.Selected(); ok {
			if !card.Edit.Enabled && !card.Inspect.Enabled {
				return nil, true
			}
			if d.callbacks.OnEditCard != nil {
				return d.callbacks.OnEditCard(card.ID), true
			}
		}
	}
	if d.focusedPane == PaneSessions {
		if sess, ok := d.sessionList.Selected(); ok && sess.Rename.Enabled {
			d.renameSessionID = sess.ID
			d.renameInput.SetValue(sess.Name)
			d.renameInput.Focus()
			d.renamePending = false
			d.renameErr = nil
			d.renameModal.Open()
		}
	}
	return nil, true
}

func (d *Dashboard) updateRename(msg tea.Msg) (component.Model, tea.Cmd) {
	key, isKey := msg.(tea.KeyPressMsg)
	if isKey && key.String() == keyCtrlC {
		return d, tea.Quit
	}
	if isKey && !d.renamePending {
		switch key.Code {
		case tea.KeyEsc:
			d.closeRename()
			return d, nil
		case tea.KeyEnter:
			name := strings.TrimSpace(d.renameInput.Value())
			if name == "" {
				name = d.renameSessionID
			}
			if d.callbacks.OnRenameSession != nil {
				d.renamePending = true
				return d, d.callbacks.OnRenameSession(d.renameSessionID, name)
			}
			return d, nil
		}
	}
	if d.renamePending {
		return d, nil
	}
	var cmd tea.Cmd
	d.renameInput, cmd = d.renameInput.Update(msg)
	return d, cmd
}

func (d *Dashboard) handleOpenMCP() (tea.Cmd, bool) {
	if d.callbacks.OnOpenMCP != nil {
		return d.callbacks.OnOpenMCP(), true
	}
	return nil, true
}

func (d *Dashboard) handleOpenWorkspaces() (tea.Cmd, bool) {
	if d.callbacks.OnOpenWorkspaces != nil {
		return d.callbacks.OnOpenWorkspaces(), true
	}
	return nil, true
}

func (d *Dashboard) handleOpenSettings() (tea.Cmd, bool) {
	if d.callbacks.OnOpenSettings != nil {
		return d.callbacks.OnOpenSettings(), true
	}
	return nil, true
}
func sessionIDEAvailability(row models.SessionRow) contracts.Availability { return row.OpenIDE }

func sessionTerminalAvailability(row models.SessionRow) contracts.Availability {
	return row.OpenTerminal
}

func (d *Dashboard) handleLaunchSession(
	launch func(sessionID string) tea.Cmd,
	availability func(models.SessionRow) contracts.Availability,
) (tea.Cmd, bool) {
	if d.focusedPane != PaneSessions {
		return nil, true
	}

	sess, ok := d.sessionList.Selected()
	if !ok {
		return nil, true
	}
	if available := availability(sess); !available.Enabled {
		return availabilityFeedback(available), true
	}

	if launch == nil {
		return nil, true
	}

	return launch(sess.ID), true
}

// handleSearch processes search input.
func (d *Dashboard) handleSearch(keyMsg tea.KeyPressMsg) bool {
	if keyMsg.String() == "/" && !d.search.IsActive {
		d.search.IsActive = true
		return true
	}

	if !d.search.IsActive {
		return false
	}

	switch keyMsg.Code {
	case tea.KeyEsc:
		d.cancelSearch()
		return true
	case tea.KeyEnter:
		d.search.IsActive = false
		d.syncCenterSelection()
		return true
	case tea.KeyBackspace:
		d.handleSearchBackspace()
		return true
	default:
		if len(keyMsg.Text) > 0 {
			for _, ch := range keyMsg.Text {
				d.handleSearchRune(ch)
			}
			return true
		}
	}

	return false
}

func (d *Dashboard) cancelSearch() {
	d.search.CardsQuery = ""
	d.search.SessionsQuery = ""
	d.search.IsActive = false
	d.cardList.SetSearchQuery("")
	d.sessionList.SetSearchQuery("")
	d.syncCenterSelection()
}

func (d *Dashboard) handleSearchBackspace() {
	if d.focusedPane == PaneCards && len(d.search.CardsQuery) > 0 {
		d.search.CardsQuery = d.search.CardsQuery[:len(d.search.CardsQuery)-1]
		d.cardList.SetSearchQuery(d.search.CardsQuery)
	} else if d.focusedPane == PaneSessions && len(d.search.SessionsQuery) > 0 {
		d.search.SessionsQuery = d.search.SessionsQuery[:len(d.search.SessionsQuery)-1]
		d.sessionList.SetSearchQuery(d.search.SessionsQuery)
		d.syncCenterSelection()
	}
}

func (d *Dashboard) handleSearchRune(ch rune) {
	if unicode.IsPrint(ch) && !unicode.IsSpace(ch) {
		if d.focusedPane == PaneCards {
			d.search.CardsQuery += string(ch)
			d.cardList.SetSearchQuery(d.search.CardsQuery)
		} else {
			d.search.SessionsQuery += string(ch)
			d.sessionList.SetSearchQuery(d.search.SessionsQuery)
			d.syncCenterSelection()
		}
	}
}

// handleEnter processes enter key based on focused pane.
func (d *Dashboard) handleEnter() (tea.Cmd, bool) {
	if d.focusedPane == PaneSessions {
		return d.handleSessionEnter()
	}

	if card, ok := d.cardList.Selected(); ok {
		if !card.Launch.Enabled {
			return availabilityFeedback(card.Launch), true
		}
		if d.callbacks.OnLaunchCard != nil {
			return d.callbacks.OnLaunchCard(card.ID), true
		}
	}
	return nil, true
}

func (d *Dashboard) handleSessionEnter() (tea.Cmd, bool) {
	sess, ok := d.sessionList.Selected()
	if !ok {
		return nil, true
	}

	if sess.Relaunch.Enabled {
		if d.callbacks.OnRelaunch != nil {
			return d.callbacks.OnRelaunch(sess.ID), true
		}
		return nil, true
	}
	if !sess.Attach.Enabled {
		return availabilityFeedback(firstUnavailable(sess.Relaunch, sess.Attach)), true
	}
	if d.callbacks.OnAttach != nil {
		return d.callbacks.OnAttach(sess.ID), true
	}

	return nil, true
}

// handleAttach attaches to selected session.
func (d *Dashboard) handleAttach() (tea.Cmd, bool) {
	if d.focusedPane != PaneSessions {
		return nil, false
	}

	sess, ok := d.sessionList.Selected()
	if !ok {
		return nil, true
	}
	if !sess.Attach.Enabled {
		return availabilityFeedback(sess.Attach), true
	}

	if d.callbacks.OnAttach != nil {
		return d.callbacks.OnAttach(sess.ID), true
	}

	return nil, true
}

// handleKill kills the selected session.
func (d *Dashboard) handleKill() (tea.Cmd, bool) {
	if d.focusedPane != PaneSessions {
		return nil, false
	}

	sess, ok := d.sessionList.Selected()
	if !ok {
		return nil, true
	}

	if !sess.Stop.Enabled {
		return availabilityFeedback(sess.Stop), true
	}

	if d.callbacks.OnKill == nil {
		return nil, true
	}

	cmd, err := d.callbacks.OnKill(sess.ID)
	if err != nil {
		return func() tea.Msg {
			return messages.ErrorMsg{Err: err}
		}, true
	}
	return cmd, true
}

// handleDelete shows delete confirmation.
func (d *Dashboard) handleDelete() (tea.Cmd, bool) {
	if d.focusedPane == PaneSessions {
		return d.handleDeleteSession()
	}

	if d.focusedPane == PaneCards {
		return d.handleDeleteCard()
	}

	return nil, false
}

func (d *Dashboard) handleDeleteSession() (tea.Cmd, bool) {
	sess, ok := d.sessionList.Selected()
	if !ok {
		return nil, false
	}

	if !sess.Remove.Enabled {
		return availabilityFeedback(sess.Remove), true
	}

	if sess.TemporaryWorkspace {
		d.pending = PendingAction{
			Code:      "delete-session",
			SessionID: sess.ID,
		}
		d.deleteModal.SetContent("Delete session and its temporary workspace?")
		d.deleteModal.SetLegend("Enter/y: Confirm • Esc/n: Cancel")
		d.deleteModal.Open()
		return nil, true
	}

	if d.callbacks.OnRemove == nil {
		return nil, true
	}

	cmd, err := d.callbacks.OnRemove(sess.ID)
	if err != nil {
		return func() tea.Msg {
			return messages.ErrorMsg{Err: err}
		}, true
	}
	return cmd, true
}

func firstUnavailable(values ...contracts.Availability) contracts.Availability {
	for _, value := range values {
		if !value.Enabled {
			return value
		}
	}
	return contracts.Availability{}
}

func (d *Dashboard) handleDeleteCard() (tea.Cmd, bool) {
	card, ok := d.cardList.Selected()
	if !ok {
		return nil, false
	}
	if !card.Delete.Enabled {
		if card.Retry.Enabled && d.callbacks.OnRetryCardDeletion != nil {
			return d.callbacks.OnRetryCardDeletion(card.ID), true
		}
		return availabilityFeedback(card.Delete), true
	}

	d.pending = PendingAction{
		Code:   "delete-card",
		CardID: card.ID,
	}
	if card.Shared {
		d.deleteModal.SetContent("Delete this shared card globally?")
	} else {
		d.deleteModal.SetContent("Delete this ID card?")
	}
	d.deleteModal.SetLegend("Enter/y: Confirm • Esc/n: Cancel")
	d.deleteModal.Open()
	return nil, true
}

// handleSwitch shows switch modal for terminated sessions.
func (d *Dashboard) handleSwitch() (tea.Cmd, bool) {
	if d.focusedPane != PaneSessions {
		return nil, false
	}

	if sess, ok := d.sessionList.Selected(); ok {
		if sess.Switch.Enabled {
			dashboardID, generation := d.dashboardID, d.dashboardGeneration
			return func() tea.Msg {
				return messages.AgentSwitchRequestedMsg{
					SessionID:   sess.ID,
					SessionName: sess.Name,
					DashboardID: dashboardID,
					Generation:  generation,
				}
			}, true
		}
		return availabilityFeedback(sess.Switch), true
	}

	return nil, false
}

func availabilityFeedback(value contracts.Availability) tea.Cmd {
	if value.Enabled || value.Reason == "" {
		return nil
	}
	return func() tea.Msg { return messages.ErrorMsg{Err: errors.New(value.Reason)} }
}

// updateDeleteModal handles delete confirmation modal.
func (d *Dashboard) updateDeleteModal(msg tea.Msg) (component.Model, tea.Cmd) {
	keyMsg, ok := msg.(tea.KeyPressMsg)
	if !ok {
		return d, nil
	}

	switch keyMsg.Code {
	case tea.KeyEnter:
		return d.confirmDelete()
	case tea.KeyEsc:
		d.deleteModal.Close()
		d.pending = PendingAction{}
		return d, nil
	default:
		if len(keyMsg.Text) > 0 {
			switch keyMsg.String() {
			case "y":
				return d.confirmDelete()
			case "n":
				d.deleteModal.Close()
				d.pending = PendingAction{}
				return d, nil
			}
		}
	}

	return d, nil
}

func (d *Dashboard) confirmDelete() (component.Model, tea.Cmd) {
	d.deleteModal.Close()
	pending := d.pending
	d.pending = PendingAction{}

	switch pending.Code {
	case "delete-session":
		if d.callbacks.OnRemove != nil {
			cmd, err := d.callbacks.OnRemove(pending.SessionID)
			if err != nil {
				return d, func() tea.Msg { return messages.ErrorMsg{Err: err} }
			}
			d.syncCenterSelection()
			return d, cmd
		}
	case "delete-card":
		if d.callbacks.OnDeleteCard != nil {
			cmd, err := d.callbacks.OnDeleteCard(pending.CardID)
			if err != nil {
				return d, func() tea.Msg { return messages.ErrorMsg{Err: err} }
			}
			return d, cmd
		}
	}
	return d, nil
}

// updateFocusedPane routes update to focused pane.
func (d *Dashboard) updateFocusedPane(msg tea.Msg) (component.Model, tea.Cmd) {
	var cmd tea.Cmd

	if d.focusedPane == PaneSessions {
		model, c := d.sessionList.Update(msg)
		d.sessionList, _ = model.(*components.SessionList)
		cmd = c

		d.syncCenterSelection()
	} else {
		model, c := d.cardList.Update(msg)
		d.cardList, _ = model.(*components.CardList)
		cmd = c
	}

	return d, cmd
}

// togglePane switches between cards and sessions.
func (d *Dashboard) togglePane() {
	if d.focusedPane == PaneCards && len(d.sessionRows) > 0 {
		d.focusedPane = PaneSessions
	} else {
		d.focusedPane = PaneCards
	}
	d.syncCenterSelection()
}

// SetSize implements component.Model.
func (d *Dashboard) SetSize(width, height int) {
	d.Base.SetSize(width, height)
	if d.cardImpactOpen || d.cardResultOpen {
		d.cardImpactViewport.SetWidth(max(1, min(width-cardImpactMargin, cardImpactMaxWidth)))
		d.cardImpactViewport.SetHeight(max(1, min(height-cardImpactMargin, cardImpactMaxHeight)))
	}

	// Allocate each pane from its content minimum before distributing extra width.
	const minSessionsPaneWidth = 20
	const minCardsPaneWidth = 30
	const sessionsWidthDivisor = 5
	const cardsWidthNumerator = 34
	const cardsWidthDenominator = 100
	d.sessionsWidth = min(width, max(minSessionsPaneWidth, width/sessionsWidthDivisor))
	d.cardsWidth = min(max(0, width-d.sessionsWidth), max(minCardsPaneWidth, width*cardsWidthNumerator/cardsWidthDenominator))
	d.centerWidth = max(0, width-d.sessionsWidth-d.cardsWidth)

	// The coordinator sizes the dashboard to (terminal rows - CoordinatorRows).
	// For the whole render (header + body + footer) to fill the terminal with no
	// gap, the body - the outer pane height - is every terminal row minus the
	// header and footer rows.
	paneHeight := height + CoordinatorRows - dashboardHeaderRows - dashboardFooterRows
	d.contentHeight = paneHeight

	// In border-box, lists must fit inside outer Height - borders (2) - title block (2) = paneHeight - 4.
	// Center pane has no title block, so its component fits in outer Height - borders (2) = paneHeight - 2.
	d.cardList.SetSize(d.cardsWidth-paneBorderRing, paneHeight-paneBorderRing-centerTitleBlock)
	d.sessionList.SetSize(d.sessionsWidth-paneBorderRing, paneHeight-paneBorderRing-centerTitleBlock)
	d.center.SetSize(
		d.centerWidth-paneBorderRing-2*paneContentGutter,
		paneHeight-paneBorderRing,
	)
	d.deleteModal.SetSize(width, height)
	d.renameModal.SetSize(width, height)
	d.renameInput.SetWidth(dashboardModalInputWidth(width))
}

// View renders the dashboard.
func (d *Dashboard) View() string {
	if d.cardResultOpen {
		content := "Deletion result\n" + d.cardImpactViewport.View() + "\nEsc: close  ↑/↓: scroll"
		modal := lipgloss.NewStyle().Border(lipgloss.RoundedBorder()).Padding(0, 1).Render(content)
		return lipgloss.Place(d.Width, d.Height, lipgloss.Center, lipgloss.Center, modal)
	}
	if d.cardImpactOpen {
		content := "Delete this card globally?\n" + d.cardImpactViewport.View() + "\nEnter: confirm  Esc: cancel  ↑/↓: scroll"
		modal := lipgloss.NewStyle().Border(lipgloss.RoundedBorder()).Padding(0, 1).Render(content)
		return lipgloss.Place(d.Width, d.Height, lipgloss.Center, lipgloss.Center, modal)
	}
	// Handle modal overlays
	if d.deleteModal.IsOpen() {
		return d.renderWithOverlay(d.deleteModal.View())
	}
	if d.renameModal.IsOpen() {
		content := d.renameInput.View()
		if d.renamePending {
			content += "\nSaving…"
		} else {
			content += "\nEnter: save  Esc: cancel"
		}
		if d.renameErr != nil {
			const errorPrefix = "Save failed: "
			errorWidth := max(0, d.renameInput.Width()-lipgloss.Width(errorPrefix))
			errorText := errorPrefix + components.TruncateTail(components.DisplayText(d.renameErr.Error()), errorWidth)
			content += "\n" + errorText
		}
		d.renameModal.SetContent(content)
		return d.renderWithOverlay(d.renameModal.View())
	}

	return d.renderBase()
}

// renderBase renders the three-pane layout.
func (d *Dashboard) renderBase() string {
	// Build panes
	leftPane := d.renderCardsPane()
	centerPane := d.renderCenterPane()
	rightPane := d.renderSessionsPane()

	// Join horizontally
	body := lipgloss.JoinHorizontal(lipgloss.Top,
		leftPane,
		centerPane,
		rightPane,
	)

	// Header
	headerText := "K A N K U R O"
	if d.dashboardName != "" {
		headerText += " — " + components.DisplayText(d.dashboardName)
	}
	if d.Width > 0 {
		headerText = components.TruncateTail(headerText, max(1, d.Width-cardsListPadding*2))
	}
	header := lipgloss.NewStyle().
		Foreground(styles.White).
		Background(styles.PrimaryColor).
		Padding(0, cardsListPadding).
		MarginBottom(1).
		Bold(true).
		Render(headerText)

	// Footer
	footer := d.renderFooter()

	return header + "\n" + body + "\n" + footer
}

// renderCardsPane renders the left pane.
func (d *Dashboard) renderCardsPane() string {
	style := lipgloss.NewStyle().
		Width(d.cardsWidth).
		Height(d.contentHeight).
		BorderStyle(lipgloss.NormalBorder()).
		BorderForeground(normalBorderColor)

	if d.focusedPane == PaneCards {
		style = style.BorderForeground(focusedBorderColor)
	}

	cardTitle := "ID Cards"
	if page, total := d.cardList.Pages(); total > 1 {
		indicator := fmt.Sprintf(" %d/%d", page, total)
		inner := max(0, d.cardsWidth-paneBorderRing-paneTitlePadding)
		cardTitle = components.TruncateHead(cardTitle, max(0, inner-lipgloss.Width(indicator))) + indicator
	}
	title := d.renderPaneTitle(cardTitle, d.search.CardsQuery,
		d.search.IsActive && d.focusedPane == PaneCards, d.cardsWidth)

	content := lipgloss.JoinVertical(lipgloss.Left,
		paneTitleStyle().Render(title),
		d.cardList.View(),
	)

	return style.Render(content)
}

// renderCenterPane renders the center pane.
func (d *Dashboard) renderCenterPane() string {
	// Note: MaxWidth/MaxHeight here would clip the right/bottom borders because
	// they cap the total rendered size *including* the border ring. The inner
	// SessionCenter already hard-clamps its own output to centerWidth ×
	// contentHeight via clampToSize, so the bordered pane below is guaranteed
	// to be exactly centerWidth+2 × contentHeight+2.
	style := lipgloss.NewStyle().
		Width(d.centerWidth).
		Height(d.contentHeight).
		BorderStyle(lipgloss.RoundedBorder()).
		BorderForeground(normalBorderColor)

	// Final defensive clamp: even though SessionCenter clamps its own View()
	// and the bordered style above adds exactly 2 cells in each dimension,
	// hard-truncate the rendered pane to the expected outer size as a last
	// safety net. This is what prevents punctual overflow from a single
	// unforeseen content shape (malformed escapes, exotic graphemes, etc.)
	// from breaking the whole dashboard layout.
	// The center was sized to (centerWidth, contentHeight + centerTitleBlock)
	// in SetSize, so its body is up to contentHeight + centerTitleBlock rows.
	// Adding the 2-cell border ring gives the expected bordered pane height.
	// Cutting this short would shave the bottom border off.
	content := lipgloss.NewStyle().Padding(0, paneContentGutter).Render(d.center.View())
	rendered := style.Render(content)
	maxW := d.centerWidth
	maxH := d.contentHeight
	return components.ClampToSize(rendered, maxW, maxH)
}

// paneBorderRing is the number of rows/columns added by a 4-side lipgloss
// border around a pane (1 top + 1 bottom, 1 left + 1 right).
// centerTitleBlock is the number of rows the cards/sessions panes spend on
// their internal title + filter/spacer line before the list. The center pane
// has no such title block, so we extend its inner height by the same amount
// to keep the three panes' bottom borders aligned.
const (
	paneBorderRing    = 2
	centerTitleBlock  = 2
	paneContentGutter = 2

	// paneTitlePadding is the columns the title block's horizontal padding takes
	// from a pane's inner width.
	paneTitlePadding      = paneContentGutter + paneTitleRightPadding
	paneTitleRightPadding = 1
)

// Rows of the dashboard render, top to bottom: the header and its bottom
// margin, the panes, the footer. The dashboard fills all of the terminal's rows
// (CoordinatorRows, defined in constants.go, is what the coordinator holds back
// before sizing it).
const (
	dashboardHeaderRows = 2
	dashboardFooterRows = 1
)

// renderedHeight is how many rows renderBase produces: every terminal row.
func (d *Dashboard) renderedHeight() int {
	return dashboardHeaderRows + d.contentHeight + dashboardFooterRows
}

// renderPaneTitle renders a pane's two-line title block: the title, then the
// search or filter line (or a blank spacer). The query is user text; the
// label stays and the head of the query is clipped, because its end is where
// the user is typing. width is the pane's outer width.
func (d *Dashboard) renderPaneTitle(title, query string, searching bool, width int) string {
	const searchLabel, filterLabel = "Search: ", "Filter: "

	title = components.TruncateHead(title, max(0, width-paneBorderRing-paneTitlePadding))
	label := filterLabel
	switch {
	case searching:
		label = searchLabel
	case query == "":
		return styles.TitleStyle.Render(title) + "\n "
	}
	inner := max(0, width-paneBorderRing-paneTitlePadding)
	query = components.TruncateTail(components.DisplayText(query), inner-len(label))
	return styles.TitleStyle.Render(title) + "\n" +
		lipgloss.NewStyle().Foreground(styles.Gray).Render(label+query)
}

// renderSessionsPane renders the right pane.
func (d *Dashboard) renderSessionsPane() string {
	style := lipgloss.NewStyle().
		Width(d.sessionsWidth).
		Height(d.contentHeight).
		BorderStyle(lipgloss.NormalBorder()).
		BorderForeground(normalBorderColor)

	if d.focusedPane == PaneSessions {
		style = style.BorderForeground(focusedBorderColor)
	}

	title := d.renderPaneTitle("Active Sessions", d.search.SessionsQuery,
		d.search.IsActive && d.focusedPane == PaneSessions, d.sessionsWidth)

	var content string
	if len(d.sessionRows) == 0 && !d.search.IsActive && d.search.SessionsQuery == "" {
		// Empty state
		content = renderEmptySessionsState(max(0, d.sessionsWidth-paneBorderRing), d.sessionList.Height)
	} else {
		content = d.sessionList.View()
	}

	pane := lipgloss.JoinVertical(lipgloss.Left,
		paneTitleStyle().Render(title),
		content,
	)

	return style.Render(pane)
}

func paneTitleStyle() lipgloss.Style {
	return lipgloss.NewStyle().Padding(0, paneTitleRightPadding, 0, paneContentGutter)
}

// Footer key groups. The footer shows the navigation group, the group of the
// focused pane and the global group, so it carries only keys that do
// something here.
const (
	footerNav             = "[Nav] Tab"
	footerCards           = "[Card] Enter=Launch n=New e=Edit"
	footerSessions        = "[Session] Enter=Attach/Relaunch m=Message e=Rename o=IDE t=Terminal s=Switch x=Kill Del=Remove"
	footerSessionsCompact = "[Session] Enter=Attach/Relaunch m=Message e=Rename x=Kill"
	footerGlobal          = "[Global] M=MCP w=Workspaces c=Settings q=Quit"
	footerGlobalMinimal   = "[Global] q=Quit"
	footerGroupGap        = "  "
)

// footerText picks the richest key legend that fits width. It gives up, in
// order: the navigation group, the rest of the global group (q=Quit stays),
// the focused pane's group - and as a last resort clips the line.
func (d *Dashboard) footerText(width int) string {
	pane := footerCards
	_, canDuplicate := d.duplicableCard()
	if canDuplicate {
		pane += " d=Duplicate"
	}
	navigation := footerNav
	if d.dashboardID != "" {
		navigation = "[Nav] Tab Esc=Dashboards"
	}
	if card, ok := d.cardList.Selected(); d.focusedPane == PaneCards && ok && card.Retry.Enabled {
		pane = "[Card] r=Retry deletion"
	}
	if d.focusedPane == PaneSessions {
		pane = footerSessions
	}
	candidates := [][]string{
		{navigation, pane, footerGlobal},
		{navigation, pane, footerGlobalMinimal},
	}
	if d.dashboardID == "" {
		candidates = append(candidates, []string{pane, footerGlobal}, []string{pane, footerGlobalMinimal})
	}
	if canDuplicate {
		candidates = append(candidates, []string{navigation, pane, "q=Quit"})
	}
	if d.focusedPane == PaneSessions {
		candidates = append(candidates,
			[]string{navigation, "[Session] Enter=Attach m=Message e=Rename t=Terminal", footerGlobalMinimal},
			[]string{navigation, "[Session] Enter=Attach m=Message t=Terminal", footerGlobalMinimal},
		)
		if d.dashboardID != "" {
			candidates = append(candidates,
				[]string{"Esc=Dashboards", "[Session] Enter=Attach m=Message e=Rename t=Terminal", "q=Quit"},
			)
		}
		candidates = append(candidates, []string{footerSessionsCompact, footerGlobalMinimal})
	}
	candidates = append(candidates, []string{navigation, footerGlobalMinimal}, []string{pane, footerGlobalMinimal})
	candidates = append(candidates, []string{footerGlobalMinimal})
	if width <= 0 { // not sized yet: nothing to fit
		return strings.Join(candidates[0], footerGroupGap)
	}
	for _, groups := range candidates {
		if text := strings.Join(groups, footerGroupGap); lipgloss.Width(text) <= width {
			return text
		}
	}
	return components.TruncateHead(footerGlobalMinimal, width)
}

func dashboardModalInputWidth(width int) int {
	modalWidth := min(width, max(40, width*3/5)) //nolint:mnd // matches Modal.SetSize responsive width
	return max(1, min(renameInputMaxWidth, modalWidth-renameModalChromeWidth))
}

// renderFooter renders the keyboard shortcuts, fitted to the dashboard's width.
func (d *Dashboard) renderFooter() string {
	return lipgloss.NewStyle().Foreground(styles.Gray).Render(d.footerText(d.Width))
}

// renderWithOverlay renders dashboard with modal overlay.
func (d *Dashboard) renderWithOverlay(modalContent string) string {
	return lipgloss.Place(d.Width, d.renderedHeight(), lipgloss.Center, lipgloss.Center, modalContent)
}

// renderEmptySessionsState renders the empty state artwork.
func renderEmptySessionsState(width, height int) string {
	crowASCII := `
      ,   ,
     / \_/ \
     ( o . o )
     \  ^  /
      |||||

   The puppets
   are resting
`
	return lipgloss.NewStyle().
		Width(width).
		Height(height).
		Align(lipgloss.Center, lipgloss.Center).
		Foreground(styles.Gray).
		Render(components.ClipBlock(crowASCII, width, height))
}

// Dashboard-specific theme colors.
var (
	normalBorderColor  = styles.Gray         //nolint:gochecknoglobals // UI theme colors
	focusedBorderColor = styles.PrimaryColor //nolint:gochecknoglobals // UI theme colors
)
