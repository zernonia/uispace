'use client'
// Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'

export interface SortableListProps {
  items: SortableItem[]
  onReorder?: (event: { items: SortableItem[]; item: SortableItem; from: number; to: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SortableList(props: SortableListProps) {
  const [controller] = useState(() => createSortableList({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['ul']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onReorder: props.onReorder })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sortable-list', controller: controller })
    controller.mount(root.current!, () => flushSync(() => {}))
    return () => controller.destroy()
  }, [controller])

  return (
    <ul data-slot="sortable-list" data-us="" ref={root} className={props.className}>
      {state.items.map((item) => (
        <li key={item.id} data-slot="sortable-item" data-id={item.id}>
          <button type="button" data-slot="sortable-handle" aria-label={'Move ' + item.label + ' (Alt+Arrow keys)'}></button>
          {item.image ? (
            <img data-slot="sortable-image" alt="" draggable="false" decoding="async" src={item.image ?? ''} />
          ) : null}
          <span data-slot="sortable-label">{item.label}</span>
          {item.meta ? (
            <span data-slot="sortable-meta">{item.meta ?? ''}</span>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
