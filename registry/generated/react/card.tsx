'use client'
// Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
// A surface with a header (title, description, action), content and a footer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCard } from '@uispace/core/card'

export interface CardProps {

  title?: ReactNode
  description?: ReactNode
  action?: ReactNode
  children?: ReactNode
  footer?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Card(props: CardProps) {
  const [controller] = useState(() => createCard({  }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="card" data-us="" ref={root} className={props.className}>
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
