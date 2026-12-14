'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Back a step; hidden on the first. Its children are its label.
import { type ReactNode } from 'react'
import { useTourContext } from './tour-context'

export interface TourBackProps {

  children?: ReactNode
}

export function TourBack(props: TourBackProps) {
  const { controller, state } = useTourContext('Back')

  return (
    <>
      {!state.first ? (
        <button type="button" data-slot="tour-back" onClick={() => controller.back()}>
          {props.children ?? (
            'Back'
          )}
        </button>
      ) : null}
    </>
  )
}
