// Generated from registry/pro/ink-smoke/ink-smoke.spec.mjs: edit the spec, then run `pnpm generate`.
// Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createInkSmoke } from '@uispace/pro/ink-smoke'

export interface InkSmokeProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function InkSmoke(props: InkSmokeProps) {
  const controller = createInkSmoke({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ink-smoke', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="ink-smoke" data-us="" ref={root} class={props.class}>
      <canvas data-slot="ink-smoke-canvas" aria-hidden="true"></canvas>
      <div data-slot="ink-smoke-content">{props.children}</div>
    </div>
  )
}
