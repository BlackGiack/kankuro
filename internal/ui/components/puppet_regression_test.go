package components_test

import (
	"strings"
	"testing"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/ui/components"
	"github.com/BlackGiack/kankuro/internal/ui/models"
	"github.com/BlackGiack/kankuro/internal/ui/views"
	"github.com/charmbracelet/x/ansi"
)

func TestSavedBuiltinSelectionRendersInCardAndSession(t *testing.T) {
	selector := views.NewPuppetSelectorModal()
	selector.SetPuppets([]models.PuppetOption{{ID: "builtin:cat", Name: "cat", Builtin: true}})
	selector.SetSelected("cat")
	selected := selector.Selected()
	if selected != "builtin:cat" {
		t.Fatalf("selection = %q", selected)
	}
	choices := contracts.DisplayChoices{Puppets: []contracts.PuppetChoice{{ID: "builtin:cat", Name: "cat", Builtin: true}}}
	for _, reference := range []string{selected, "cat"} {
		cards := []contracts.CardSummary{{ID: "c", Name: "Card", Puppet: reference}}
		card := models.CardRows(cards, choices)[0]
		session := models.SessionRows([]contracts.SessionSummary{{ID: "s", CardID: "c"}}, cards, choices)[0]
		want := strings.TrimSpace(strings.Split(components.RenderPuppetArtwork("cat", true, nil), "\n")[0])
		cardView := ansi.Strip(components.RenderCardItem(card, false, 60))
		center := components.NewSessionCenter()
		center.SetSize(60, 20)
		center.SetSession(&session)
		if !strings.Contains(cardView, want) || !strings.Contains(ansi.Strip(center.View()), want) {
			t.Fatalf("reference %q: cat artwork missing\ncard: %s\ncenter: %s", reference, cardView, ansi.Strip(center.View()))
		}
	}
}

func TestPuppetIDPrecedesCollidingName(t *testing.T) {
	raster := contracts.PuppetRaster{Width: 1, Height: 2, Pixels: []uint32{0xff0000ff, 0x0000ffff}}
	choices := contracts.DisplayChoices{Puppets: []contracts.PuppetChoice{
		{ID: "builtin:cat", Name: "cat", Builtin: true},
		{ID: "custom-id", Name: "builtin:cat", Raster: raster},
	}}
	selector := views.NewPuppetSelectorModal()
	selector.SetPuppets(
		[]models.PuppetOption{{ID: "builtin:cat", Name: "cat", Builtin: true}, {ID: "custom-id", Name: "builtin:cat", Raster: raster}},
	)
	for _, tc := range []struct {
		reference string
		builtin   bool
	}{{"builtin:cat", true}, {"custom-id", false}, {"cat", true}} {
		selector.SetSelected(tc.reference)
		if tc.reference != "cat" && selector.Selected() != tc.reference {
			t.Fatalf("selector %q = %q", tc.reference, selector.Selected())
		}
		cards := []contracts.CardSummary{{ID: "c", Puppet: tc.reference}}
		card := models.CardRows(cards, choices)[0]
		session := models.SessionRows([]contracts.SessionSummary{{ID: "s", CardID: "c"}}, cards, choices)[0]
		if card.PuppetBuiltin != tc.builtin || session.PuppetBuiltin != tc.builtin || card.PuppetRaster.Valid() == tc.builtin ||
			session.PuppetRaster.Valid() == tc.builtin {
			t.Fatalf("reference %q: card %+v session %+v", tc.reference, card, session)
		}
	}
}
