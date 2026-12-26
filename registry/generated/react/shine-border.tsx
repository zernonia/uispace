'use client'
// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createShineBorder } from '@uispace/core/shine-border'

export interface ShineBorderProps {

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ShineBorder(props: ShineBorderProps) {
  const [controller] = useState(() => createShineBorder({  }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'shine-border', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="shine-border" data-us="" ref={root} className={props.className}>
      <div data-slot="shine-border-content">{props.children}</div>
    </div>
  )
}
