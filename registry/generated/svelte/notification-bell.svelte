<script lang="ts">
  // Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
  // A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNotificationBell, type Notice } from '@uiverse/core/notification-bell'

  let { items, onopen }: {
    items: Notice[]
    onopen?: (event: { id: string }) => void
  } = $props()

  const controller = createNotificationBell({
    items: untrack(() => items),
    onOpen: (event) => onopen?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="notification-bell" bind:this={root} data-open={state.open ? '' : undefined}>
  <button type="button" data-slot="notification-bell-button" aria-label={state.label} aria-expanded={state.open ? 'true' : 'false'} data-ringing={state.ringing ? '' : undefined} onclick={() => controller.toggle()}>
    <span data-slot="notification-bell-icon" aria-hidden="true"></span>
    {#if state.any}
      <span data-slot="notification-bell-badge" aria-hidden="true" data-bump={state.bump}>{state.count}</span>
    {/if}
  </button>
  {#if state.open}
    <div data-slot="notification-bell-panel" role="dialog" aria-label="Notifications">
      <p data-slot="notification-bell-title">Notifications</p>
      <ul>
        {#each state.items as n (n.id)}
          <li data-unread={n.unread ? '' : undefined} style:--i={n.i}>
            <button type="button" onclick={() => controller.choose(n.id)}><b>{n.title}</b><small>{n.time}</small></button>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</div>
