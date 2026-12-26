// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createFerrofluid } from '@uispace/pro/ferrofluid'

export interface FerrofluidProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Ferrofluid(props: FerrofluidProps) {
  const controller = createFerrofluid({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ferrofluid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="ferrofluid" data-us="" ref={root} class={props.class}>
      <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
      <div data-slot="ferrofluid-content">{props.children}</div>
    </div>
  )
}
