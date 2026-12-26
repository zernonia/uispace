'use client'
// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'

export interface NotificationBellProps {
  items: Notice[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function NotificationBell(props: NotificationBellProps) {
  const [controller] = useState(() => createNotificationBell({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="notification-bell" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      <Popover open={state.open} onOpenChange={($value: any) => controller.setOpen($value)}>
        <PopoverTrigger data-part="notification-bell-button" aria-label={state.label} data-ringing={state.ringing ? '' : undefined}>
          <span data-slot="notification-bell-icon" aria-hidden="true"></span>
          {state.any ? (
            <span data-slot="notification-bell-badge" aria-hidden="true" data-bump={state.bump}>{state.count}</span>
          ) : null}
        </PopoverTrigger>
        <PopoverContent data-part="notification-bell-panel" aria-label="Notifications" data-us="" align="end">
          <p data-slot="notification-bell-title">Notifications</p>
          <ul>
            {state.items.map((n) => (
              <li key={n.id} data-unread={n.unread ? '' : undefined} style={{ '--i': n.i } as CSSProperties}>
                <button type="button" onClick={() => controller.choose(n.id)}><b>{n.title}</b><small>{n.time}</small></button>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  )
}
