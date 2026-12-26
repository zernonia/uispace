// Generated from registry/pro/black-hole/black-hole.spec.mjs: edit the spec, then run `pnpm generate`.
// A black hole whose accretion disk bends over and under its shadow; the pointer tilts the view, holding feeds it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createBlackHole } from '@uispace/pro/black-hole'

export interface BlackHoleProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function BlackHole(props: BlackHoleProps) {
  const controller = createBlackHole({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'black-hole', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="black-hole" data-us="" ref={root} class={props.class}>
      <canvas data-slot="black-hole-canvas" aria-hidden="true"></canvas>
      <div data-slot="black-hole-content">{props.children}</div>
    </div>
  )
}
