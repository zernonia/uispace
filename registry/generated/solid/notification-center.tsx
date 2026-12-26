// Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createNotificationCenter, type Notice, type SettingsGroup } from '@uispace/core/blocks/notification-center'
import { PillTabs } from './pill-tabs'
import { NotificationList } from './notification-list'
import { SettingsList } from './settings-list'

export interface NotificationCenterProps {
  heading?: string
  subheading?: string
  items: Notice[]
  groups: SettingsGroup[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function NotificationCenter(props: NotificationCenterProps) {
  const controller = createNotificationCenter({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
    groups: props.groups,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.groups, (value) => controller.setGroups(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-center', controller: controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="notification-center" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="notification-center-grid">
        <div data-slot="notification-center-inbox">
          <PillTabs items={state().tabs} value={state().tab} onChange={($event) => controller.tab($event.item.id)} />
          <NotificationList items={state().shown} onOpen={($event) => controller.open($event.id)} onDismiss={($event) => controller.dismiss($event.id)} />
          <Show when={state().empty}>
            <p data-slot="block-note">You are all caught up.</p>
          </Show>
        </div>
        <SettingsList groups={state().groups} />
      </div>
    </section>
  )
}
