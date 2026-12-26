'use client'
// Generated from registry/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createStarfield } from '@uispace/scenes/starfield'

export interface StarfieldProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Starfield(props: StarfieldProps) {
  const [controller] = useState(() => createStarfield({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'starfield', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="starfield" data-us="" ref={root} className={props.className}>
      <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
      <div data-slot="starfield-content">{props.children}</div>
    </div>
  )
}
