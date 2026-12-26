<script lang="ts">
  // Generated from registry/settings-notifications/settings-notifications.spec.mjs: edit the spec, then run `pnpm generate`.
  // Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.
  import { onMount, untrack } from 'svelte'
  import { createSettingsNotifications, type NotifyEvent } from '@uispace/core/blocks/settings-notifications'

  let { events, channels, value, onchange, class: className }: {
    events: NotifyEvent[]
    channels?: string[]
    value?: Record<string, string[]>
    onchange?: (event: { value: Record<string, string[]>; paused: boolean }) => void
    class?: string
  } = $props()

  const controller = createSettingsNotifications({
    events: untrack(() => events),
    channels: untrack(() => channels),
    value: untrack(() => value),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEvents(events))
  $effect(() => controller.setChannels(channels))
  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-notifications', controller: controller, agent: {'actions':{'flip':'Switch one event on a channel on or off: pass the event id and the channel id.','column':'Switch a whole channel on or off: pass the channel id.','pause':'Pause every notification, or resume them. The choices are kept.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="settings-notifications" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-paused={view.paused ? '' : undefined} class={className}>
  <div data-slot="settings-notifications-card">
    <header>
      <div>
        <h2>Notifications</h2>
        <p>Choose what reaches you, and where.</p>
      </div>
      <label data-slot="settings-notifications-pause">
        Pause all
        <button type="button" role="switch" aria-label="Pause all" aria-checked={view.paused ? 'true' : 'false'} onclick={() => controller.pause()}><i></i></button>
      </label>
    </header>
    <div data-slot="settings-notifications-grid" role="table" aria-label="Notification channels">
      <div data-slot="settings-notifications-row" data-head="" role="row">
        <span role="columnheader">Event</span>
        {#each view.channels as c (c.id)}
          <span role="columnheader">
            <button type="button" aria-label={c.label} aria-pressed={c.all ? 'true' : 'false'} onclick={() => controller.column(c.c)}>{c.c}</button>
          </span>
        {/each}
      </div>
      {#each view.rows as r (r.id)}
        <div data-slot="settings-notifications-row" role="row" style:--i={r.i}>
          <span role="rowheader"><b>{r.label}</b><small>{r.text}</small></span>
          {#each r.cells as x (x.id)}
            <span role="cell">
              <button type="button" role="checkbox" data-slot="settings-notifications-check" aria-checked={x.on ? 'true' : 'false'} aria-label={x.label} disabled={view.paused} onclick={() => controller.flip(x.e, x.c)}></button>
            </span>
          {/each}
        </div>
      {/each}
    </div>
  </div>
</section>
