'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Which step this is: 2 of 4.
import { useTourContext } from './tour-context'

export interface TourCountProps {
}

export function TourCount() {
  const { state } = useTourContext('Count')

  return (
    <div data-slot="tour-count">{state.number}{' of '}{state.count}</div>
  )
}
