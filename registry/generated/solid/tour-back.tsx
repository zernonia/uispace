// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Back a step; hidden on the first. Its children are its label.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useTourContext } from './tour-context'

export interface TourBackProps {

  children?: JSX.Element
}

export function TourBack(props: TourBackProps) {
  const { controller, state } = useTourContext('Back')

  return (
    <Show when={!state().first}>
      <button type="button" data-slot="tour-back" onClick={() => controller.back()}>
        {props.children ?? (
          'Back'
        )}
      </button>
    </Show>
  )
}
