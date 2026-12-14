// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createDotField } from '@uispace/scenes/dot-field'

export interface DotFieldProps {
  color?: string

  children?: JSX.Element
}

export function DotField(props: DotFieldProps) {
  const controller = createDotField({
    color: props.color,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-field', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="dot-field" ref={root}>
      <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="dot-field-content">{props.children}</div>
    </div>
  )
}
