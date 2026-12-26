// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createToriiDusk } from '@uispace/pro/torii-dusk'

export interface ToriiDuskProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ToriiDusk(props: ToriiDuskProps) {
  const controller = createToriiDusk({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'torii-dusk', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="torii-dusk" data-us="" ref={root} class={props.class}>
      <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
      <div data-slot="torii-dusk-content">{props.children}</div>
    </div>
  )
}
