// Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSynthTerrain } from '@uispace/pro/synth-terrain'

export interface SynthTerrainProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SynthTerrain(props: SynthTerrainProps) {
  const controller = createSynthTerrain({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'synth-terrain', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="synth-terrain" data-us="" ref={root} class={props.class}>
      <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
      <div data-slot="synth-terrain-content">{props.children}</div>
    </div>
  )
}
