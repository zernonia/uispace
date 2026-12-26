'use client'
// Generated from registry/pro/bar-field/bar-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A city of glowing bars rising and falling in waves; bars swell under the pointer, holding makes them jump.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createBarField } from '@uispace/pro/bar-field'

export interface BarFieldProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function BarField(props: BarFieldProps) {
  const [controller] = useState(() => createBarField({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'bar-field', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="bar-field" data-us="" ref={root} className={props.className}>
      <canvas data-slot="bar-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="bar-field-content">{props.children}</div>
    </div>
  )
}
