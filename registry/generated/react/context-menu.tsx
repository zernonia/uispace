'use client'
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

export interface ContextMenuProps {
  items?: MenuEntry[]
  onSelect?: (event: { item: MenuEntry }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ContextMenu(props: ContextMenuProps) {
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
    <div data-slot="context-menu" data-us="" ref={root} className={props.className}>
      <div data-slot="context-menu-target" tabIndex={0} aria-haspopup="menu">{props.children}</div>
      {state.open ? (
        <div role="menu" tabIndex={-1} data-slot="context-menu-content" style={{ '--menu-x': state.x + 'px', '--menu-y': state.y + 'px' } as CSSProperties}>
          {state.rows.map((row) => (
            <div key={row.id} role="none" data-slot="context-menu-row">
              {row.separator ? (
                <div role="separator" data-slot="context-menu-separator"></div>
              ) : (
                <button type="button" role="menuitem" tabIndex={-1} data-slot="context-menu-item" data-highlighted={row.highlighted ? '' : undefined} data-danger={row.danger ? '' : undefined} disabled={row.disabled} onClick={() => controller.select(row.id)} onPointerEnter={() => controller.hover(row.id)}>
                  <span>{row.label ?? ''}</span>
                  {row.shortcut ? (
                    <kbd data-slot="context-menu-shortcut">{row.shortcut ?? ''}</kbd>
                  ) : null}
                </button>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
