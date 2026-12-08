// Generated from registry/pro/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createFlowLines } from '@uiverse/pro/flow-lines'

export interface FlowLinesProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
}

export function FlowLines(props: FlowLinesProps) {
  const controller = createFlowLines({
    colors: props.colors,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="flow-lines" ref={root}>
      <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="flow-lines-content">{props.children}</div>
    </div>
  )
}
