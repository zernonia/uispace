// Generated from registry/pro/gel-button/gel-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGelButton } from '@uispace/pro/gel-button'

export interface GelButtonProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function GelButton(props: GelButtonProps) {
  const controller = createGelButton({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gel-button', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="gel-button" ref={root}>
      <canvas data-slot="gel-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="gel-button-content">{props.children}</div>
    </div>
  )
}
