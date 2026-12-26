<script lang="ts">
  // Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
  // A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
  import { onMount, untrack } from 'svelte'
  import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'

  import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/svelte/popover'

  let { items, onopen, class: className }: {
    items: Notice[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createNotificationBell({
    items: untrack(() => items),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="notification-bell" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  <Popover open={view.open} onOpenChange={($value: any) => controller.setOpen($value)}>
    <PopoverTrigger data-part="notification-bell-button" aria-label={view.label} data-ringing={view.ringing ? '' : undefined}>
      <span data-slot="notification-bell-icon" aria-hidden="true"></span>
      {#if view.any}
        <span data-slot="notification-bell-badge" aria-hidden="true" data-bump={view.bump}>{view.count}</span>
      {/if}
    </PopoverTrigger>
    <PopoverContent data-part="notification-bell-panel" aria-label="Notifications" data-us="" align="end">
      <p data-slot="notification-bell-title">Notifications</p>
      <ul>
        {#each view.items as n (n.id)}
          <li data-unread={n.unread ? '' : undefined} style:--i={n.i}>
            <button type="button" onclick={() => controller.choose(n.id)}><b>{n.title}</b><small>{n.time}</small></button>
          </li>
        {/each}
      </ul>
    </PopoverContent>
  </Popover>
</div>
