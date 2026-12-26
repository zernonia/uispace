// Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createHologramCard } from '@uispace/pro/hologram-card'

export interface HologramCardProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function HologramCard(props: HologramCardProps) {
  const controller = createHologramCard({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hologram-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="hologram-card" data-us="" ref={root} class={props.class}>
      <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
      <div data-slot="hologram-card-content">{props.children}</div>
    </div>
  )
}
