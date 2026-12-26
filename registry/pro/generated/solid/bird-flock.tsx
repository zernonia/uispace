// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createBirdFlock } from '@uispace/pro/bird-flock'

export interface BirdFlockProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function BirdFlock(props: BirdFlockProps) {
  const controller = createBirdFlock({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bird-flock', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="bird-flock" data-us="" ref={root} class={props.class}>
      <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
      <div data-slot="bird-flock-content">{props.children}</div>
    </div>
  )
}
