// Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createNotificationList, type Notice } from '@uispace/core/notification-list'

export interface NotificationListProps {
  items: Notice[]
  heading?: string
  onOpen?: (event: { id: string }) => void
  onDismiss?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function NotificationList(props: NotificationListProps) {
  const controller = createNotificationList({
    items: props.items,
    heading: props.heading,
    onOpen: (event) => props.onOpen?.(event),
    onDismiss: (event) => props.onDismiss?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-list', controller: controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="notification-list" aria-label="Notifications" data-us="" ref={root} class={props.class}>
      <header data-slot="notification-list-head">
        <h3>{state().heading}</h3>
        <span data-slot="notification-list-count" data-unread={state().unread ? '' : undefined}>{state().count}</span>
        <button type="button" data-slot="notification-list-read-all" disabled={!state().unread} onClick={() => controller.readAll()}>Mark all read</button>
      </header>
      <ul data-slot="notification-list-items">
        <For each={state().items} keyed={(n: any) => n.id}>
          {(n$: () => any) => (
            <li data-slot="notification-list-item" data-unread={n$().unread ? '' : undefined} data-kind={n$().kind} style={{ '--i': n$().i }}>
              <span data-slot="notification-list-mark" aria-hidden="true">{n$().mark}</span>
              <button type="button" data-slot="notification-list-open" onClick={() => controller.open(n$().id)}>
                <b>{n$().title}</b>
                <span>{n$().text}</span>
                <time>{n$().time}</time>
              </button>
              <span data-slot="notification-list-dot" aria-hidden="true"></span>
              <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" onClick={() => controller.dismiss(n$().id)}>×</button>
            </li>
          )}
        </For>
      </ul>
      <Show when={state().empty}>
        <p data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
      </Show>
    </section>
  )
}
