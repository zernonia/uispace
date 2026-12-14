// Generated from registry/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createAurora } from '@uispace/scenes/aurora'

export interface AuroraProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function Aurora(props: AuroraProps) {
  const controller = createAurora({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'aurora', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="aurora" ref={root}>
      <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
      <div data-slot="aurora-content">{props.children}</div>
    </div>
  )
}
