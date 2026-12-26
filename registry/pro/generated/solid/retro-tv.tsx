// Generated from registry/pro/retro-tv/retro-tv.spec.mjs: edit the spec, then run `pnpm generate`.
// A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createRetroTv } from '@uispace/pro/retro-tv'

export interface RetroTvProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function RetroTv(props: RetroTvProps) {
  const controller = createRetroTv({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'retro-tv', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="retro-tv" data-us="" ref={root} class={props.class}>
      <canvas data-slot="retro-tv-canvas" aria-hidden="true"></canvas>
      <div data-slot="retro-tv-content">{props.children}</div>
    </div>
  )
}
