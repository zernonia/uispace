'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// On to the next step, or Done on the last. Its children replace the label.
import { type ReactNode } from 'react'
import { useTourContext } from './tour-context'

export interface TourNextProps {

  children?: ReactNode
}

export function TourNext(props: TourNextProps) {
  const { controller, state } = useTourContext('Next')

  return (
    <button type="button" data-slot="tour-next" onClick={() => controller.next()}>
      {props.children ?? (
        <>
          {state.last ? 'Done' : 'Next'}
        </>
      )}
    </button>
  )
}
