<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Who is signed in: the root’s `user`, with a menu.
  import { getSidebarContext } from './sidebar-context'

  import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu'

  const context = getSidebarContext('Account')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<div data-slot="sidebar-picker">
  <Menu onAction={($value: any) => controller.act($value, 'account')}>
    <MenuTrigger data-part="sidebar-switch" data-tip={view.userName}>
      <span data-slot="sidebar-face" data-round="" aria-hidden="true">
        {#if view.userImage}
          <img alt="" src={view.userImage} />
        {:else}
          {view.userName.slice(0, 1)}
        {/if}
      </span>
      <span data-slot="sidebar-who">
        <b>{view.userName}</b>
        {#if view.userDetail}
          <small>{view.userDetail}</small>
        {/if}
      </span>
      <span data-slot="sidebar-updown" aria-hidden="true"></span>
    </MenuTrigger>
    <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
      {#each view.userMenu as m (m.id)}
        <MenuItem data-part="sidebar-choice" value={m.id}>
          {#if m.icon}
            <span data-slot="sidebar-face" aria-hidden="true" data-tint={(m.tint ?? '') ? '' : undefined} style:--sidebar-tint={(m.tint ?? '') || 'transparent'}>
              {#if controller.icon((m.icon ?? '')).path}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((m.icon ?? '')).path}></path></svg>
              {:else}
                {#if controller.icon((m.icon ?? '')).src}
                  <img alt="" src={controller.icon((m.icon ?? '')).src} />
                {:else}
                  {controller.icon((m.icon ?? '')).text}
                {/if}
              {/if}
            </span>
          {/if}
          <span data-slot="sidebar-who">
            <b>{m.label}</b>
            {#if (m.detail ?? '')}
              <small>{(m.detail ?? '')}</small>
            {/if}
          </span>
        </MenuItem>
      {/each}
    </MenuContent>
  </Menu>
</div>
