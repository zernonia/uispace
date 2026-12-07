// Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
// A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createKaleidoscope } from '@uiverse/pro/kaleidoscope'

export interface KaleidoscopeProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function Kaleidoscope(props: KaleidoscopeProps) {
  const controller = createKaleidoscope({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="kaleidoscope" ref={root}>
      <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
      <div data-slot="kaleidoscope-content">{props.children}</div>
    </div>
  )
}
