// Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
// Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createJellyfish } from '@uispace/pro/jellyfish'

export interface JellyfishProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Jellyfish(props: JellyfishProps) {
  const controller = createJellyfish({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'jellyfish', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="jellyfish" data-us="" ref={root} class={props.class}>
      <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
      <div data-slot="jellyfish-content">{props.children}</div>
    </div>
  )
}
