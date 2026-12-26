'use client'
// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRipple } from '@uispace/core/ripple'

export interface RippleProps {

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Ripple(props: RippleProps) {
  const [controller] = useState(() => createRipple({  }))
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ripple', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="ripple" data-us="" ref={root} className={props.className}>
      {props.children}
      <span data-slot="ripple-layer" aria-hidden="true"></span>
    </span>
  )
}
