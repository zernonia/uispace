// Generated from registry/pro/liquid-chrome/liquid-chrome.spec.mjs: edit the spec, then run `pnpm generate`.
// A molten chrome surface reflecting the theme colours; the pointer dents it, holding ripples it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLiquidChrome } from '@uispace/pro/liquid-chrome'

export interface LiquidChromeProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function LiquidChrome(props: LiquidChromeProps) {
  const controller = createLiquidChrome({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'liquid-chrome', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="liquid-chrome" data-us="" ref={root} class={props.class}>
      <canvas data-slot="liquid-chrome-canvas" aria-hidden="true"></canvas>
      <div data-slot="liquid-chrome-content">{props.children}</div>
    </div>
  )
}
