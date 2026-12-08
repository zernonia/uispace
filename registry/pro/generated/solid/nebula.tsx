// Generated from registry/pro/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNebula } from '@uiverse/pro/nebula'

export interface NebulaProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function Nebula(props: NebulaProps) {
  const controller = createNebula({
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
    <div data-slot="nebula" ref={root}>
      <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
      <div data-slot="nebula-content">{props.children}</div>
    </div>
  )
}
