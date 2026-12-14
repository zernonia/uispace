// Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
// Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createHourglass } from '@uispace/pro/hourglass'

export interface HourglassProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function Hourglass(props: HourglassProps) {
  const controller = createHourglass({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hourglass', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="hourglass" ref={root}>
      <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
      <div data-slot="hourglass-content">{props.children}</div>
    </div>
  )
}
