'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.
import { type ReactNode } from 'react'
import { useTourContext } from './tour-context'

export interface TourPopupProps {

  children?: ReactNode
}

export function TourPopup(props: TourPopupProps) {
  const { state } = useTourContext('Popup')

  return (
    <>
      {state.open ? (
        <div data-slot="tour-layer">
          <div data-slot="tour-spotlight" aria-hidden="true"></div>
          <div role="dialog" aria-modal="false" tabIndex={-1} data-slot="tour-card" aria-label={state.step?.title ?? 'Tour'}>{props.children}</div>
        </div>
      ) : null}
    </>
  )
}
