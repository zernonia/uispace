// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createSparkline } from '@uispace/core/sparkline'

export interface SparklineProps {
  data: number[]
  label?: string
  tone?: 'auto' | 'neutral' | 'up' | 'down'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function Sparkline(props: SparklineProps) {
  const controller = createSparkline({
    data: props.data,
    label: props.label,
    tone: props.tone,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.tone, (value) => controller.setTone(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sparkline', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="sparkline" role="img" data-us="" ref={root} aria-label={state().aria} data-tone={state().tone} class={props.class}>
      <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="sparkline-area" d={state().area}></path>
        <path data-slot="sparkline-line" d={state().line}></path>
      </svg>
      <span data-slot="sparkline-dot" aria-hidden="true" style={{ '--x': state().dotX, '--y': state().dotY }}></span>
    </span>
  )
}
