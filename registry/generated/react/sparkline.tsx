'use client'
// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSparkline } from '@uispace/core/sparkline'

export interface SparklineProps {
  data: number[]
  label?: string
  tone?: 'auto' | 'neutral' | 'up' | 'down'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function Sparkline(props: SparklineProps) {
  const [controller] = useState(() => createSparkline({ data: props.data, label: props.label, tone: props.tone, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setTone(props.tone), [controller, props.tone])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sparkline', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="sparkline" role="img" data-us="" ref={root} aria-label={state.aria} data-tone={state.tone} className={props.className}>
      <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="sparkline-area" d={state.area}></path>
        <path data-slot="sparkline-line" d={state.line}></path>
      </svg>
      <span data-slot="sparkline-dot" aria-hidden="true" style={{ '--x': state.dotX, '--y': state.dotY } as CSSProperties}></span>
    </span>
  )
}
