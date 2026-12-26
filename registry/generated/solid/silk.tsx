// Generated from registry/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
// A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSilk } from '@uispace/scenes/silk'

export interface SilkProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Silk(props: SilkProps) {
  const controller = createSilk({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'silk', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="silk" data-us="" ref={root} class={props.class}>
      <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
      <div data-slot="silk-content">{props.children}</div>
    </div>
  )
}
