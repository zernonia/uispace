<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.
  import { getSidebarContext } from './sidebar-context'

  import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu'

  const context = getSidebarContext('Switcher')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<div data-slot="sidebar-picker">
  <Menu onAction={($value: any) => controller.move($value)}>
    <MenuTrigger data-part="sidebar-switch" data-tip={view.place}>
      <span data-slot="sidebar-face" aria-hidden="true" data-tint={view.placeTint ? '' : undefined} style:--sidebar-tint={view.placeTint || 'transparent'}>
        {#if controller.icon(view.placeIcon).path}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(view.placeIcon).path}></path></svg>
        {:else}
          {#if controller.icon(view.placeIcon).src}
            <img alt="" src={controller.icon(view.placeIcon).src} />
          {:else}
            {controller.icon(view.placeIcon).text}
          {/if}
        {/if}
      </span>
      <span data-slot="sidebar-who">
        <b>{view.place}</b>
        {#if view.placeDetail}
          <small>{view.placeDetail}</small>
        {/if}
      </span>
      <span data-slot="sidebar-updown" aria-hidden="true"></span>
    </MenuTrigger>
    <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
      {#each view.workspaces as w (w.id)}
        <MenuItem data-part="sidebar-choice" data-current={w.id === view.workspace ? '' : undefined} aria-current={w.id === view.workspace ? 'true' : undefined} value={w.id}>
          <span data-slot="sidebar-face" aria-hidden="true" data-tint={(w.tint ?? '') ? '' : undefined} style:--sidebar-tint={(w.tint ?? '') || 'transparent'}>
            {#if controller.icon(w.icon ?? w.label.slice(0, 1)).path}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={controller.icon(w.icon ?? w.label.slice(0, 1)).path}></path>
              </svg>
            {:else}
              {#if controller.icon(w.icon ?? w.label.slice(0, 1)).src}
                <img alt="" src={controller.icon(w.icon ?? w.label.slice(0, 1)).src} />
              {:else}
                {controller.icon(w.icon ?? w.label.slice(0, 1)).text}
              {/if}
            {/if}
          </span>
          <span data-slot="sidebar-who">
            <b>{w.label}</b>
            {#if (w.detail ?? '')}
              <small>{(w.detail ?? '')}</small>
            {/if}
          </span>
        </MenuItem>
      {/each}
    </MenuContent>
  </Menu>
</div>
