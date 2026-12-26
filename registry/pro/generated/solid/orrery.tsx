// Generated from registry/pro/orrery/orrery.spec.mjs: edit the spec, then run `pnpm generate`.
// A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createOrrery } from '@uispace/pro/orrery'

export interface OrreryProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Orrery(props: OrreryProps) {
  const controller = createOrrery({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orrery', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="orrery" data-us="" ref={root} class={props.class}>
      <canvas data-slot="orrery-canvas" aria-hidden="true"></canvas>
      <div data-slot="orrery-content">{props.children}</div>
    </div>
  )
}
