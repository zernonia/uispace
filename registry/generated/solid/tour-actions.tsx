// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The row for Skip, Back and Next at the foot of the card.
import type { JSX } from '@solidjs/web'
import { useTourContext } from './tour-context'

export interface TourActionsProps {

  children?: JSX.Element
}

export function TourActions(props: TourActionsProps) {
  const {  } = useTourContext('Actions')

  return (
    <div data-slot="tour-actions">{props.children}</div>
  )
}
