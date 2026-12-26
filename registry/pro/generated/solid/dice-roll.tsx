// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createDiceRoll } from '@uispace/pro/dice-roll'

export interface DiceRollProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function DiceRoll(props: DiceRollProps) {
  const controller = createDiceRoll({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dice-roll', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="dice-roll" data-us="" ref={root} class={props.class}>
      <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
      <div data-slot="dice-roll-content">{props.children}</div>
    </div>
  )
}
