package components

import (
	"fmt"
	"strings"
	"testing"
)

type measuredLabel struct {
	id, label string
	calls     *int
}

func (i measuredLabel) GetID() string          { return i.id }
func (i measuredLabel) GetLabel() string       { return i.label }
func (i measuredLabel) GetDescription() string { return "" }
func (i measuredLabel) LabelForWidth(width int) string {
	*i.calls++
	return TruncateHead(i.label, width)
}

func TestFittedLabelsCachedAcrossRedraws(t *testing.T) {
	list := NewCapabilityList(CapabilityListConfig{Title: "Skills", MaxVisible: 3})
	calls := 0
	var items []CapabilityItem
	for i := range 500 {
		items = append(items, measuredLabel{id: fmt.Sprint(i), label: strings.Repeat("same", 20) + fmt.Sprint(i), calls: &calls})
	}
	list.SetItems(items)
	list.SetSize(40, 6)
	list.SetSearchQuery("same")
	list.View()
	first := calls
	if first == 0 {
		t.Fatal("labels were not fitted")
	}
	list.SetSearchQuery("same0")
	list.View()
	list.SetCursor(1)
	list.View()
	if calls != first {
		t.Fatalf("redraw refitted labels: %d -> %d", first, calls)
	}
	list.SetSize(50, 6)
	list.View()
	if calls <= first {
		t.Fatal("width change did not invalidate cache")
	}
	second := calls
	list.SetItems(items)
	list.View()
	if calls <= second {
		t.Fatal("inventory change did not invalidate cache")
	}
}

func BenchmarkFittedLabelsCachedRedraw(b *testing.B) {
	list := NewCapabilityList(CapabilityListConfig{Title: "Skills", MaxVisible: 3})
	calls := 0
	var items []CapabilityItem
	for i := range 500 {
		items = append(items, measuredLabel{id: fmt.Sprint(i), label: strings.Repeat("same", 20) + fmt.Sprint(i), calls: &calls})
	}
	list.SetItems(items)
	list.SetSize(40, 6)
	list.SetSearchQuery("same0")
	list.View()
	b.ReportAllocs()
	b.ResetTimer()
	for range b.N {
		list.View()
	}
}
