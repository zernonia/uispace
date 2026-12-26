'use client'
// Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A round button that fans its actions out in an arc, one after another.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'

export interface RadialMenuProps {
  items: RadialItem[]
  onSelect?: (event: { item: RadialItem }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RadialMenu(props: RadialMenuProps) {
  const [controller] = useState(() => createRadialMenu({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'radial-menu', controller: controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="radial-menu" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      {state.items.map((item) => (
        <button key={item.id} type="button" data-slot="radial-menu-item" aria-label={item.label} title={item.label} tabIndex={state.open ? 0 : -1} onClick={() => controller.select(item.id)} style={{ '--angle': item.angle, '--i': item.i } as CSSProperties}>{item.icon}</button>
      ))}
      <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
    </div>
  )
}
