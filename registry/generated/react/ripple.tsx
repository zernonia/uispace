'use client'
// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createRipple } from '@uiverse/core/ripple'

export interface RippleProps {

  children?: ReactNode
}

export function Ripple(props: RippleProps) {
  const [controller] = useState(() => createRipple({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="ripple" ref={root}>
      {props.children}
      <span data-slot="ripple-layer" aria-hidden="true"></span>
    </span>
  )
}
