'use client'
// Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function NotificationCenter(props: NotificationCenterProps) {
  const [controller] = useState(() => createNotificationCenter({ heading: props.heading, subheading: props.subheading, items: props.items, groups: props.groups }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'notification-center', controller: controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="notification-center" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="notification-center-grid">
        <div data-slot="notification-center-inbox">
          <PillTabs items={state.tabs} value={state.tab} onChange={($event) => controller.tab($event.item.id)} />
          <NotificationList items={state.shown} onOpen={($event) => controller.open($event.id)} onDismiss={($event) => controller.dismiss($event.id)} />
          {state.empty ? (
            <p data-slot="block-note">You are all caught up.</p>
          ) : null}
        </div>
        <SettingsList groups={state.groups} />
      </div>
    </section>
  )
}
