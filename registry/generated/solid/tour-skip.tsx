// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Ends the tour early (`finish` reports it not completed).
import type { JSX } from '@solidjs/web'
import { useTourContext } from './tour-context'

export interface TourSkipProps {

  children?: JSX.Element
}

export function TourSkip(props: TourSkipProps) {
  const { controller } = useTourContext('Skip')

  return (
    <button type="button" data-slot="tour-skip" onClick={() => controller.close()}>
      {props.children ?? (
        'Skip'
      )}
    </button>
  )
}
