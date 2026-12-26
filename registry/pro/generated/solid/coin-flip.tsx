// Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
// A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCoinFlip } from '@uispace/pro/coin-flip'

export interface CoinFlipProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function CoinFlip(props: CoinFlipProps) {
  const controller = createCoinFlip({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'coin-flip', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="coin-flip" data-us="" ref={root} class={props.class}>
      <canvas data-slot="coin-flip-canvas" aria-hidden="true"></canvas>
      <div data-slot="coin-flip-content">{props.children}</div>
    </div>
  )
}
