// Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCodeRain } from '@uispace/pro/code-rain'

export interface CodeRainProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function CodeRain(props: CodeRainProps) {
  const controller = createCodeRain({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'code-rain', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="code-rain" data-us="" ref={root} class={props.class}>
      <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
      <div data-slot="code-rain-content">{props.children}</div>
    </div>
  )
}
