// Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createWaveLines } from '@uispace/scenes/wave-lines'

export interface WaveLinesProps {
  color?: string

  children?: JSX.Element
}

export function WaveLines(props: WaveLinesProps) {
  const controller = createWaveLines({
    color: props.color,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'wave-lines', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="wave-lines" ref={root}>
      <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="wave-lines-content">{props.children}</div>
    </div>
  )
}
