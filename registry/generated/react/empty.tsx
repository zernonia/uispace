'use client'
// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createEmpty } from '@uispace/core/empty'

export interface EmptyProps {

  icon?: ReactNode
  title?: ReactNode
  children?: ReactNode
  actions?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Empty(props: EmptyProps) {
  const [controller] = useState(() => createEmpty({  }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'empty', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="empty" data-us="" ref={root} className={props.className}>
      <div data-slot="empty-media" aria-hidden="true">{props.icon}</div>
      <div data-slot="empty-title">{props.title}</div>
      <div data-slot="empty-description">{props.children}</div>
      <div data-slot="empty-actions">{props.actions}</div>
    </div>
  )
}
