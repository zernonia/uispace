// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createGlobe } from '@uispace/pro/globe'

export interface GlobeProps {
  color?: string
  speed?: number

  /** Added to the root element's classes. */
  class?: string
}

export function Globe(props: GlobeProps) {
  const controller = createGlobe({
    color: props.color,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="globe" role="img" aria-label="A spinning globe" data-us="" ref={root} class={props.class}>
      <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
    </div>
  )
}
