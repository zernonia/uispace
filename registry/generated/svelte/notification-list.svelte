<script lang="ts">
  // Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNotificationList, type Notice } from '@uiverse/core/notification-list'

  let { items, heading, onopen, ondismiss }: {
    items: Notice[]
    heading?: string
    onopen?: (event: { id: string }) => void
    ondismiss?: (event: { id: string }) => void
  } = $props()

  const controller = createNotificationList({
    items: untrack(() => items),
    heading: untrack(() => heading),
    onOpen: (event) => onopen?.(event),
    onDismiss: (event) => ondismiss?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="notification-list" aria-label="Notifications" bind:this={root}>
  <header data-slot="notification-list-head">
    <h3>{state.heading}</h3>
    <span data-slot="notification-list-count" data-unread={state.unread ? '' : undefined}>{state.count}</span>
    <button type="button" data-slot="notification-list-read-all" disabled={!state.unread} onclick={() => controller.readAll()}>Mark all read</button>
  </header>
  <ul data-slot="notification-list-items">
    {#each state.items as n (n.id)}
      <li data-slot="notification-list-item" data-unread={n.unread ? '' : undefined} data-kind={n.kind} style:--i={n.i}>
        <span data-slot="notification-list-mark" aria-hidden="true">{n.mark}</span>
        <button type="button" data-slot="notification-list-open" onclick={() => controller.open(n.id)}><b>{n.title}</b><span>{n.text}</span><time>{n.time}</time></button>
        <span data-slot="notification-list-dot" aria-hidden="true"></span>
        <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" onclick={() => controller.dismiss(n.id)}>×</button>
      </li>
    {/each}
  </ul>
  {#if state.empty}
    <p data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
  {/if}
</section>
