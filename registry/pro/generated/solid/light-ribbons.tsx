// Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
// Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLightRibbons } from '@uispace/pro/light-ribbons'

export interface LightRibbonsProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function LightRibbons(props: LightRibbonsProps) {
  const controller = createLightRibbons({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'light-ribbons', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="light-ribbons" data-us="" ref={root} class={props.class}>
      <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
      <div data-slot="light-ribbons-content">{props.children}</div>
    </div>
  )
}
