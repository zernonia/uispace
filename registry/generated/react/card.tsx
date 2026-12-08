'use client'
// Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
// A surface with a header (title, description, action), content and a footer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCard } from '@uiverse/core/card'

export interface CardProps {

  title?: ReactNode
  description?: ReactNode
  action?: ReactNode
  children?: ReactNode
  footer?: ReactNode
}

export function Card(props: CardProps) {
  const [controller] = useState(() => createCard({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="card" ref={root}>
      <div data-slot="card-header">
        <div data-slot="card-title">{props.title}</div>
        <div data-slot="card-description">{props.description}</div>
        <div data-slot="card-action">{props.action}</div>
      </div>
      <div data-slot="card-content">{props.children}</div>
      <div data-slot="card-footer">{props.footer}</div>
    </div>
  )
}
