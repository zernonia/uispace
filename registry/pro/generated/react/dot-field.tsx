'use client'
// Generated from registry/pro/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createDotField } from '@uiverse/pro/dot-field'

export interface DotFieldProps {
  color?: string

  children?: ReactNode
}

export function DotField(props: DotFieldProps) {
  const [controller] = useState(() => createDotField({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dot-field" ref={root}>
      <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="dot-field-content">{props.children}</div>
    </div>
  )
}
