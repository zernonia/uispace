// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTiltCard } from '@uiverse/core/tilt-card'

export interface TiltCardProps {
  max?: number

  children?: JSX.Element
}

export function TiltCard(props: TiltCardProps) {
  const controller = createTiltCard({
    max: props.max,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="tilt-card" ref={root}>
      <div data-slot="tilt-card-inner">
        {props.children}
        <span data-slot="tilt-card-glare" aria-hidden="true"></span>
      </div>
    </div>
  )
}
