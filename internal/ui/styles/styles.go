package styles

import "charm.land/lipgloss/v2"

// Theme colors shared across views.
var (
	PrimaryColor      = lipgloss.Color("#8E44AD")
	HighlightColor    = lipgloss.Color("#16A085")
	Gray              = lipgloss.Color("240")
	SecondaryColor    = lipgloss.Color("#C0392B")
	White             = lipgloss.Color("#FFFFFF")
	HotPink           = lipgloss.Color("#FF69B4")
	DeepCharcoal      = lipgloss.Color("#1A1A1A")
	TitleStyle        = lipgloss.NewStyle().Bold(true).Foreground(PrimaryColor)
	SuccessStyle      = lipgloss.NewStyle().Foreground(HighlightColor).Bold(true)
	ReportHeaderStyle = lipgloss.NewStyle().Foreground(HighlightColor)
	LabelStyle        = lipgloss.NewStyle().Foreground(lipgloss.Color("#FFFFFF")).Bold(true)
	HelpStyle         = lipgloss.NewStyle().Foreground(Gray)
	ErrorStyle        = lipgloss.NewStyle().Foreground(SecondaryColor).Bold(true)
)
