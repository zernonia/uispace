<script lang="ts">
  // Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
  import { onMount, untrack } from 'svelte'
  import { createNotificationList, type Notice } from '@uispace/core/notification-list'

  let { items, heading, onopen, ondismiss, class: className }: {
    items: Notice[]
    heading?: string
    onopen?: (event: { id: string }) => void
    ondismiss?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createNotificationList({
    items: untrack(() => items),
    heading: untrack(() => heading),
    onOpen: (event) => onopen?.(event),
    onDismiss: (event) => ondismiss?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-list', controller: controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="notification-list" aria-label="Notifications" data-us="" bind:this={root} class={className}>
  <header data-slot="notification-list-head">
    <h3>{view.heading}</h3>
    <span data-slot="notification-list-count" data-unread={view.unread ? '' : undefined}>{view.count}</span>
    <button type="button" data-slot="notification-list-read-all" disabled={!view.unread} onclick={() => controller.readAll()}>Mark all read</button>
  </header>
  <ul data-slot="notification-list-items">
    {#each view.items as n (n.id)}
      <li data-slot="notification-list-item" data-unread={n.unread ? '' : undefined} data-kind={n.kind} style:--i={n.i}>
        <span data-slot="notification-list-mark" aria-hidden="true">{n.mark}</span>
        <button type="button" data-slot="notification-list-open" onclick={() => controller.open(n.id)}><b>{n.title}</b><span>{n.text}</span><time>{n.time}</time></button>
        <span data-slot="notification-list-dot" aria-hidden="true"></span>
        <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" onclick={() => controller.dismiss(n.id)}>×</button>
      </li>
    {/each}
  </ul>
  {#if view.empty}
    <p data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
  {/if}
</section>
