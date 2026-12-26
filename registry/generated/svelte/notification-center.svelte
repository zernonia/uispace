<script lang="ts">
  // Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
  // A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.
  import { onMount, untrack } from 'svelte'
  import { createNotificationCenter, type Notice, type SettingsGroup } from '@uispace/core/blocks/notification-center'
  import PillTabs from './pill-tabs.svelte'
  import NotificationList from './notification-list.svelte'
  import SettingsList from './settings-list.svelte'

  let { heading, subheading, items, groups, onopen, class: className }: {
    heading?: string
    subheading?: string
    items: Notice[]
    groups: SettingsGroup[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createNotificationCenter({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
    groups: untrack(() => groups),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setGroups(groups))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-center', controller: controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="notification-center" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="notification-center-grid">
    <div data-slot="notification-center-inbox">
      <PillTabs items={view.tabs} value={view.tab} onchange={($event) => controller.tab($event.item.id)} />
      <NotificationList items={view.shown} onopen={($event) => controller.open($event.id)} ondismiss={($event) => controller.dismiss($event.id)} />
      {#if view.empty}
        <p data-slot="block-note">You are all caught up.</p>
      {/if}
    </div>
    <SettingsList groups={view.groups} />
  </div>
</section>
