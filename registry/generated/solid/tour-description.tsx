// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s text.
import type { JSX } from '@solidjs/web'
import { useTourContext } from './tour-context'

export interface TourDescriptionProps {
}

export function TourDescription() {
  const { state } = useTourContext('Description')

  return (
    <p data-slot="tour-body">{state().step?.body ?? ''}</p>
  )
}
