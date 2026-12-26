'use client'
// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createDotField } from '@uispace/scenes/dot-field'

export interface DotFieldProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function DotField(props: DotFieldProps) {
  const [controller] = useState(() => createDotField({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dot-field', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dot-field" data-us="" ref={root} className={props.className}>
      <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="dot-field-content">{props.children}</div>
    </div>
  )
}
