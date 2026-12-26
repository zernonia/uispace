// Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
// A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createClothFlag } from '@uispace/pro/cloth-flag'

export interface ClothFlagProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ClothFlag(props: ClothFlagProps) {
  const controller = createClothFlag({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cloth-flag', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="cloth-flag" data-us="" ref={root} class={props.class}>
      <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
      <div data-slot="cloth-flag-content">{props.children}</div>
    </div>
  )
}
