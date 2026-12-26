'use client'
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
import { ContextMenuContext } from './context-menu-context'

export interface ContextMenuRootProps {
  items?: MenuEntry[]
  onSelect?: (event: { item: MenuEntry }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ContextMenuRoot(props: ContextMenuRootProps) {
  const [controller] = useState(() => createContextMenu({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <ContextMenuContext.Provider value={{ controller, state }}>
      <div data-slot="context-menu" data-us="" ref={root} className={props.className}>{props.children}</div>
    </ContextMenuContext.Provider>
  )
}
