// Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
// Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNeonSign } from '@uispace/pro/neon-sign'

export interface NeonSignProps {
  colors?: string[]
  speed?: number
  text?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function NeonSign(props: NeonSignProps) {
  const controller = createNeonSign({
    colors: props.colors,
    speed: props.speed,
    text: props.text,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-sign', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="neon-sign" data-us="" ref={root} class={props.class}>
      <canvas data-slot="neon-sign-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-sign-content">{props.children}</div>
    </div>
  )
}
