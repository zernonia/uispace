'use client'
// Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createNotificationList, type Notice } from '@uispace/core/notification-list'

export interface NotificationListProps {
  items: Notice[]
  heading?: string
  onOpen?: (event: { id: string }) => void
  onDismiss?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function NotificationList(props: NotificationListProps) {
  const [controller] = useState(() => createNotificationList({ items: props.items, heading: props.heading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen, onDismiss: props.onDismiss })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'notification-list', controller: controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="notification-list" aria-label="Notifications" data-us="" ref={root} className={props.className}>
      <header data-slot="notification-list-head">
        <h3>{state.heading}</h3>
        <span data-slot="notification-list-count" data-unread={state.unread ? '' : undefined}>{state.count}</span>
        <button type="button" data-slot="notification-list-read-all" disabled={!state.unread} onClick={() => controller.readAll()}>Mark all read</button>
      </header>
      <ul data-slot="notification-list-items">
        {state.items.map((n) => (
          <li key={n.id} data-slot="notification-list-item" data-unread={n.unread ? '' : undefined} data-kind={n.kind} style={{ '--i': n.i } as CSSProperties}>
            <span data-slot="notification-list-mark" aria-hidden="true">{n.mark}</span>
            <button type="button" data-slot="notification-list-open" onClick={() => controller.open(n.id)}><b>{n.title}</b><span>{n.text}</span><time>{n.time}</time></button>
            <span data-slot="notification-list-dot" aria-hidden="true"></span>
            <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" onClick={() => controller.dismiss(n.id)}>×</button>
          </li>
        ))}
      </ul>
      {state.empty ? (
        <p data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
      ) : null}
    </section>
  )
}
