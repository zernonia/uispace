// Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
// Interfering sine fields in the theme colours; the pointer adds its own wave source.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPlasma } from '@uispace/pro/plasma'

export interface PlasmaProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Plasma(props: PlasmaProps) {
  const controller = createPlasma({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'plasma', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="plasma" data-us="" ref={root} class={props.class}>
      <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-content">{props.children}</div>
    </div>
  )
}
