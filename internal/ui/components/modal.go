package components

import (
	tea "charm.land/bubbletea/v2"
	"charm.land/lipgloss/v2"

	"github.com/BlackGiack/kankuro/internal/ui/component"
)

// ModalState is the open/confirmed/cancelled bookkeeping shared by every
// modal. Embed it (by value) in a modal type to get Open, Close, IsOpen,
// Confirmed and Cancelled; call Confirm/Cancel from the modal's Update. A
// modal that needs extra work on open defines its own Open and calls
// ModalState.Open from it, otherwise a stale confirm/cancel survives a reopen.
type ModalState struct {
	open, confirmed, cancelled bool
}

func (s *ModalState) Open() { s.open = true; s.confirmed = false; s.cancelled = false }

func (s *ModalState) Close() { s.open = false; s.confirmed = false; s.cancelled = false }

func (s *ModalState) IsOpen() bool { return s.open }

func (s *ModalState) Confirmed() bool { return s.confirmed }

func (s *ModalState) Cancelled() bool { return s.cancelled }

func (s *ModalState) Confirm() { s.confirmed = true }

func (s *ModalState) Cancel() { s.cancelled = true }

const minModalWidth = 40

type Modal struct {
	component.Base
	ModalState

	title      string
	content    string
	legend     string
	modalWidth int
}

func NewModal(title string) *Modal {
	return &Modal{
		title:      title,
		modalWidth: minModalWidth,
	}
}

func (m *Modal) SetSize(width, height int) {
	m.Base.SetSize(width, height)
	m.modalWidth = ModalWidth(width)
}

func ModalWidth(width int) int {
	const (
		widthNumerator   = 3
		widthDenominator = 5
	)
	return min(width, max(minModalWidth, width*widthNumerator/widthDenominator))
}

func (m *Modal) SetContent(content string) {
	m.content = content
}

func (m *Modal) SetLegend(legend string) {
	m.legend = legend
}

func (m *Modal) Init() tea.Cmd {
	return nil
}

func (m *Modal) Update(_ tea.Msg) (component.Model, tea.Cmd) {
	return m, nil
}

func (m *Modal) View() string {
	if !m.IsOpen() {
		return ""
	}

	dialog := lipgloss.NewStyle().
		Border(lipgloss.RoundedBorder()).
		BorderForeground(lipgloss.Color("#8E44AD")).
		Padding(modalPaddingHeight, modalPaddingWidth).
		Width(m.modalWidth)

	titleStyle := lipgloss.NewStyle().
		Bold(true).
		Foreground(lipgloss.Color("#FFFFFF"))

	content := titleStyle.Render(m.title)
	if m.content != "" {
		content += "\n\n" + m.content
	}

	if m.legend != "" {
		legendStyle := lipgloss.NewStyle().
			Foreground(lipgloss.Color("240"))
		content += "\n\n" + legendStyle.Render(m.legend)
	}

	return dialog.Render(content)
}
