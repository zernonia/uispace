'use client'
// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createEmpty } from '@uiverse/core/empty'

export interface EmptyProps {

  icon?: ReactNode
  title?: ReactNode
  children?: ReactNode
  actions?: ReactNode
}

export function Empty(props: EmptyProps) {
  const [controller] = useState(() => createEmpty({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="empty" ref={root}>
      <div data-slot="empty-media" aria-hidden="true">{props.icon}</div>
      <div data-slot="empty-title">{props.title}</div>
      <div data-slot="empty-description">{props.children}</div>
      <div data-slot="empty-actions">{props.actions}</div>
    </div>
  )
}
