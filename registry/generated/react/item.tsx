'use client'
// Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
// A row with media, a title and description, and actions, for lists, settings and results.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createItem } from '@uispace/core/item'

export interface ItemProps {
  variant?: 'default' | 'outline' | 'muted'

  media?: ReactNode
  title?: ReactNode
  children?: ReactNode
  actions?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Item(props: ItemProps) {
  const [controller] = useState(() => createItem({ variant: props.variant }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'item', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="item" data-us="" ref={root} data-variant={state.variant ?? 'outline'} className={props.className}>
      <div data-slot="item-media">{props.media}</div>
      <div data-slot="item-content">
        <div data-slot="item-title">{props.title}</div>
        <div data-slot="item-description">{props.children}</div>
      </div>
      <div data-slot="item-actions">{props.actions}</div>
    </div>
  )
}
