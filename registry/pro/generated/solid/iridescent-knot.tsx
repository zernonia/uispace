// Generated from registry/pro/iridescent-knot/iridescent-knot.spec.mjs: edit the spec, then run `pnpm generate`.
// A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createIridescentKnot } from '@uispace/pro/iridescent-knot'

export interface IridescentKnotProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function IridescentKnot(props: IridescentKnotProps) {
  const controller = createIridescentKnot({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'iridescent-knot', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="iridescent-knot" data-us="" ref={root} class={props.class}>
      <canvas data-slot="iridescent-knot-canvas" aria-hidden="true"></canvas>
      <div data-slot="iridescent-knot-content">{props.children}</div>
    </div>
  )
}
