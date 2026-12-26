// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover'

export interface NotificationBellProps {
  items: Notice[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function NotificationBell(props: NotificationBellProps) {
  const controller = createNotificationBell({
    items: props.items,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="notification-bell" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <Popover open={state().open} onOpenChange={($value: any) => controller.setOpen($value)}>
        <PopoverTrigger data-part="notification-bell-button" aria-label={state().label} data-ringing={state().ringing ? '' : undefined}>
          <span data-slot="notification-bell-icon" aria-hidden="true"></span>
          <Show when={state().any}>
            <span data-slot="notification-bell-badge" aria-hidden="true" data-bump={state().bump}>{state().count}</span>
          </Show>
        </PopoverTrigger>
        <PopoverContent data-part="notification-bell-panel" aria-label="Notifications" data-us="" align="end">
          <p data-slot="notification-bell-title">Notifications</p>
          <ul>
            <For each={state().items} keyed={(n: any) => n.id}>
              {(n$: () => any) => (
                <li data-unread={n$().unread ? '' : undefined} style={{ '--i': n$().i }}>
                  <button type="button" onClick={() => controller.choose(n$().id)}><b>{n$().title}</b><small>{n$().time}</small></button>
                </li>
              )}
            </For>
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  )
}
