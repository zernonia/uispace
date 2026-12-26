// Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createOrigamiCrane } from '@uispace/pro/origami-crane'

export interface OrigamiCraneProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function OrigamiCrane(props: OrigamiCraneProps) {
  const controller = createOrigamiCrane({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'origami-crane', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="origami-crane" data-us="" ref={root} class={props.class}>
      <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
      <div data-slot="origami-crane-content">{props.children}</div>
    </div>
  )
}
