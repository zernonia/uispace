// Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSoundSphere } from '@uispace/pro/sound-sphere'

export interface SoundSphereProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SoundSphere(props: SoundSphereProps) {
  const controller = createSoundSphere({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sound-sphere', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="sound-sphere" data-us="" ref={root} class={props.class}>
      <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="sound-sphere-content">{props.children}</div>
    </div>
  )
}
