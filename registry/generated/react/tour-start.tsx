'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts the tour, shown while it isn’t running. Its children are its label.
import { type ReactNode } from 'react'
import { useTourContext } from './tour-context'

export interface TourStartProps {

  children?: ReactNode
}

export function TourStart(props: TourStartProps) {
  const { controller, state } = useTourContext('Start')

  return (
    <>
      {!state.open ? (
        <button type="button" data-slot="tour-start" onClick={() => controller.start()}>
          {props.children ?? (
            'Take the tour'
          )}
        </button>
      ) : null}
    </>
  )
}
