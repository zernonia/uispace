// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createConfetti } from '@uiverse/core/confetti'

export interface ConfettiProps {
  colors?: string[]

  children?: JSX.Element
}

export function Confetti(props: ConfettiProps) {
  const controller = createConfetti({
    colors: props.colors,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="confetti" ref={root}>
      <canvas data-slot="confetti-canvas" aria-hidden="true"></canvas>
      {props.children}
    </span>
  )
}
