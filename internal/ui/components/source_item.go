package components

import (
	"fmt"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
)

// SourceItem defines the interface for items in a source list.
type SourceItem interface {
	// Display returns the string representation for the list.
	Display() string

	// ID returns a unique identifier (may be empty for a new item).
	ID() string
}

// WorkspaceSourceItem wraps a workspace source configuration.
type WorkspaceSourceItem struct {
	Source contracts.SourceRow
}

func (w WorkspaceSourceItem) Display() string {
	marker := " "
	if w.Source.IsRoot {
		marker = "R"
	}
	return fmt.Sprintf("[%s] %s", marker, w.Source.Path)
}

func (w WorkspaceSourceItem) ID() string {
	return w.Source.Identity
}

// PathSourceItem carries the identity of a path-only source.
type PathSourceItem struct{ Path, Identity string }

func (p PathSourceItem) Display() string { return p.Path }
func (p PathSourceItem) ID() string      { return p.Identity }
