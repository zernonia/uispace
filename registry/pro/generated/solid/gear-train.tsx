// Generated from registry/pro/gear-train/gear-train.spec.mjs: edit the spec, then run `pnpm generate`.
// Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGearTrain } from '@uispace/pro/gear-train'

export interface GearTrainProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function GearTrain(props: GearTrainProps) {
  const controller = createGearTrain({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gear-train', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="gear-train" data-us="" ref={root} class={props.class}>
      <canvas data-slot="gear-train-canvas" aria-hidden="true"></canvas>
      <div data-slot="gear-train-content">{props.children}</div>
    </div>
  )
}
