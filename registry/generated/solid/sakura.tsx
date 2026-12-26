// Generated from registry/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSakura } from '@uispace/scenes/sakura'

export interface SakuraProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Sakura(props: SakuraProps) {
  const controller = createSakura({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sakura', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="sakura" data-us="" ref={root} class={props.class}>
      <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
      <div data-slot="sakura-content">{props.children}</div>
    </div>
  )
}
