package components

import "github.com/BlackGiack/kankuro/internal/ui/models"

func RenderCardItem(card models.CardRow, selected bool, listWidth int) string {
	return renderCardItem(card, selected, listWidth, newCardDelegate())
}
