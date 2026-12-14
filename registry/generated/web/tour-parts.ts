// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Tour as parts: one import for the root and every part.
import { TourRootElement, defineTourRoot } from './tour-root'
import { TourStartElement, defineTourStart } from './tour-start'
import { TourPopupElement, defineTourPopup } from './tour-popup'
import { TourCountElement, defineTourCount } from './tour-count'
import { TourTitleElement, defineTourTitle } from './tour-title'
import { TourDescriptionElement, defineTourDescription } from './tour-description'
import { TourActionsElement, defineTourActions } from './tour-actions'
import { TourBackElement, defineTourBack } from './tour-back'
import { TourNextElement, defineTourNext } from './tour-next'
import { TourSkipElement, defineTourSkip } from './tour-skip'

export { TourRootElement, defineTourRoot, TourStartElement, defineTourStart, TourPopupElement, defineTourPopup, TourCountElement, defineTourCount, TourTitleElement, defineTourTitle, TourDescriptionElement, defineTourDescription, TourActionsElement, defineTourActions, TourBackElement, defineTourBack, TourNextElement, defineTourNext, TourSkipElement, defineTourSkip }
/** Registers <us-tour-root> and its parts, the root first. */
export function defineTourParts() {
  defineTourRoot()
  defineTourStart()
  defineTourPopup()
  defineTourCount()
  defineTourTitle()
  defineTourDescription()
  defineTourActions()
  defineTourBack()
  defineTourNext()
  defineTourSkip()
}
