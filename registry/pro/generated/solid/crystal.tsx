// Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted gem splitting light into the theme colours inside a cage of glowing edges.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCrystal } from '@uispace/pro/crystal'

export interface CrystalProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Crystal(props: CrystalProps) {
  const controller = createCrystal({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'crystal', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="crystal" data-us="" ref={root} class={props.class}>
      <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
      <div data-slot="crystal-content">{props.children}</div>
    </div>
  )
}
