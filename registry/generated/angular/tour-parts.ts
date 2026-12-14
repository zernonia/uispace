// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Tour as parts: one import for the root and every part.
import { TourRoot } from './tour-root'
import { TourStart } from './tour-start'
import { TourPopup } from './tour-popup'
import { TourCount } from './tour-count'
import { TourTitle } from './tour-title'
import { TourDescription } from './tour-description'
import { TourActions } from './tour-actions'
import { TourBack } from './tour-back'
import { TourNext } from './tour-next'
import { TourSkip } from './tour-skip'

export { TourRoot, TourStart, TourPopup, TourCount, TourTitle, TourDescription, TourActions, TourBack, TourNext, TourSkip }
/** Every part, for a component's imports. */
export const TourParts = [TourRoot, TourStart, TourPopup, TourCount, TourTitle, TourDescription, TourActions, TourBack, TourNext, TourSkip] as const
