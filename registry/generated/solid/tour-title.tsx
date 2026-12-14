// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s title.
import type { JSX } from '@solidjs/web'
import { useTourContext } from './tour-context'

export interface TourTitleProps {
}

export function TourTitle() {
  const { state } = useTourContext('Title')

  return (
    <div data-slot="tour-title">{state().step?.title ?? ''}</div>
  )
}
