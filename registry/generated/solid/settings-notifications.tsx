// Generated from registry/settings-notifications/settings-notifications.spec.mjs: edit the spec, then run `pnpm generate`.
// Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createSettingsNotifications, type NotifyEvent } from '@uispace/core/blocks/settings-notifications'

export interface SettingsNotificationsProps {
  events: NotifyEvent[]
  channels?: string[]
  value?: Record<string, string[]>
  onChange?: (event: { value: Record<string, string[]>; paused: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsNotifications(props: SettingsNotificationsProps) {
  const controller = createSettingsNotifications({
    events: props.events,
    channels: props.channels,
    value: props.value,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.events, (value) => controller.setEvents(value))
  createEffect(() => props.channels, (value) => controller.setChannels(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-notifications', controller: controller, agent: {'actions':{'flip':'Switch one event on a channel on or off: pass the event id and the channel id.','column':'Switch a whole channel on or off: pass the channel id.','pause':'Pause every notification, or resume them. The choices are kept.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-notifications" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-paused={state().paused ? '' : undefined} class={props.class}>
      <div data-slot="settings-notifications-card">
        <header>
          <div>
            <h2>Notifications</h2>
            <p>Choose what reaches you, and where.</p>
          </div>
          <label data-slot="settings-notifications-pause">
            Pause all
            <button type="button" role="switch" aria-label="Pause all" aria-checked={state().paused ? 'true' : 'false'} onClick={() => controller.pause()}><i></i></button>
          </label>
        </header>
        <div data-slot="settings-notifications-grid" role="table" aria-label="Notification channels">
          <div data-slot="settings-notifications-row" data-head="" role="row">
            <span role="columnheader">Event</span>
            <For each={state().channels} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <span role="columnheader">
                  <button type="button" aria-label={c$().label} aria-pressed={c$().all ? 'true' : 'false'} onClick={() => controller.column(c$().c)}>{c$().c}</button>
                </span>
              )}
            </For>
          </div>
          <For each={state().rows} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <div data-slot="settings-notifications-row" role="row" style={{ '--i': r$().i }}>
                <span role="rowheader"><b>{r$().label}</b><small>{r$().text}</small></span>
                <For each={r$().cells} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <span role="cell">
                      <button type="button" role="checkbox" data-slot="settings-notifications-check" aria-checked={x$().on ? 'true' : 'false'} aria-label={x$().label} disabled={state().paused} onClick={() => controller.flip(x$().e, x$().c)}></button>
                    </span>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
