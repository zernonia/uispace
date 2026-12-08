// Generated from registry/pro/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTopography } from '@uiverse/pro/topography'

export interface TopographyProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function Topography(props: TopographyProps) {
  const controller = createTopography({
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
    <div data-slot="topography" ref={root}>
      <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
      <div data-slot="topography-content">{props.children}</div>
    </div>
  )
}
