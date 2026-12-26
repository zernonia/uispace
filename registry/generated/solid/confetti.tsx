// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createConfetti } from '@uispace/core/confetti'

export interface ConfettiProps {
  colors?: string[]

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Confetti(props: ConfettiProps) {
  const controller = createConfetti({
    colors: props.colors,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'confetti', controller: controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="confetti" data-us="" ref={root} class={props.class}>
      <canvas data-slot="confetti-canvas" hidden="" aria-hidden="true"></canvas>
      {props.children}
    </span>
  )
}
