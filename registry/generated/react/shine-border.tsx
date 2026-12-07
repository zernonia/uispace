'use client'
// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createShineBorder } from '@uiverse/core/shine-border'

export interface ShineBorderProps {

  children?: ReactNode
}

export function ShineBorder(props: ShineBorderProps) {
  const [controller] = useState(() => createShineBorder({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="shine-border" ref={root}>
      <div data-slot="shine-border-content">{props.children}</div>
    </div>
  )
}
