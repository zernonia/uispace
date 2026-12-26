'use client'
// Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPinList, type PinItem } from '@uispace/core/pin-list'

export interface PinListProps {
  items: PinItem[]
  onPinChange?: (event: { item: PinItem; pinned: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PinList(props: PinListProps) {
  const [controller] = useState(() => createPinList({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPinChange: props.onPinChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pin-list', controller: controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="pin-list" data-us="" ref={root} className={props.className}>
      {state.pinned.length ? (
        <p data-slot="pin-list-heading">Pinned</p>
      ) : null}
      <ul data-slot="pin-list-group" data-group="pinned">
        {state.pinned.map((item) => (
          <li key={item.id} data-slot="pin-list-item" data-pinned="" data-id={item.id}>
            <div data-slot="pin-list-text"><b>{item.title}</b><small>{item.meta ?? ''}</small></div>
            <button type="button" data-slot="pin-list-pin" aria-pressed="true" aria-label={'Unpin ' + item.title} onClick={() => controller.toggle(item.id)}></button>
          </li>
        ))}
      </ul>
      <p data-slot="pin-list-heading">All</p>
      <ul data-slot="pin-list-group" data-group="rest">
        {state.rest.map((item) => (
          <li key={item.id} data-slot="pin-list-item" data-id={item.id}>
            <div data-slot="pin-list-text"><b>{item.title}</b><small>{item.meta ?? ''}</small></div>
            <button type="button" data-slot="pin-list-pin" aria-pressed="false" aria-label={'Pin ' + item.title} onClick={() => controller.toggle(item.id)}></button>
          </li>
        ))}
      </ul>
    </div>
  )
}
