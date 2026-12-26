// Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createParticleMorph } from '@uispace/pro/particle-morph'

export interface ParticleMorphProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ParticleMorph(props: ParticleMorphProps) {
  const controller = createParticleMorph({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'particle-morph', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="particle-morph" data-us="" ref={root} class={props.class}>
      <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
      <div data-slot="particle-morph-content">{props.children}</div>
    </div>
  )
}
