<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.
  import { onMount, untrack } from 'svelte'
  import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

  import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu'

  let { groups, value, variant, side, collapsed, collapse, submenu, resizable, width, minWidth, maxWidth, shortcut, brand, logo, search, workspaces, workspace, user, collapseBelow, phone, onvaluechange, oncollapsedchange, onwidthchange, onworkspacechange, onaction, class: className }: {
    groups?: SidebarGroup[]
    value?: string
    variant?: SidebarVariant
    side?: 'left' | 'right'
    collapsed?: boolean
    collapse?: 'icons' | 'hidden' | 'none'
    submenu?: 'unfold' | 'drill'
    resizable?: boolean
    width?: number
    minWidth?: number
    maxWidth?: number
    shortcut?: string
    brand?: string
    logo?: string
    search?: string
    workspaces?: SidebarChoice[]
    workspace?: string
    user?: SidebarUser
    collapseBelow?: number
    phone?: 'bar' | 'drawer'
    onvaluechange?: (event: SidebarChange) => void
    oncollapsedchange?: (event: { collapsed: boolean }) => void
    onwidthchange?: (event: { width: number }) => void
    onworkspacechange?: (event: { value: string }) => void
    onaction?: (event: { value: string; from: 'item' | 'account' }) => void
    class?: string
  } = $props()

  const controller = createSidebar({
    groups: untrack(() => groups),
    value: untrack(() => value),
    variant: untrack(() => variant),
    side: untrack(() => side),
    collapsed: untrack(() => collapsed),
    collapse: untrack(() => collapse),
    submenu: untrack(() => submenu),
    resizable: untrack(() => resizable),
    width: untrack(() => width),
    minWidth: untrack(() => minWidth),
    maxWidth: untrack(() => maxWidth),
    shortcut: untrack(() => shortcut),
    brand: untrack(() => brand),
    logo: untrack(() => logo),
    search: untrack(() => search),
    workspaces: untrack(() => workspaces),
    workspace: untrack(() => workspace),
    user: untrack(() => user),
    collapseBelow: untrack(() => collapseBelow),
    phone: untrack(() => phone),
    onValueChange: (event) => onvaluechange?.(event),
    onCollapsedChange: (event) => oncollapsedchange?.(event),
    onWidthChange: (event) => onwidthchange?.(event),
    onWorkspaceChange: (event) => onworkspacechange?.(event),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setVariant(variant))
  $effect(() => controller.setSide(side))
  $effect(() => controller.setCollapsed(collapsed))
  $effect(() => controller.setCollapse(collapse))
  $effect(() => controller.setSubmenu(submenu))
  $effect(() => controller.setResizable(resizable))
  $effect(() => controller.setWidth(width))
  $effect(() => controller.setMinWidth(minWidth))
  $effect(() => controller.setMaxWidth(maxWidth))
  $effect(() => controller.setShortcut(shortcut))
  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setLogo(logo))
  $effect(() => controller.setSearch(search))
  $effect(() => controller.setWorkspaces(workspaces))
  $effect(() => controller.setWorkspace(workspace))
  $effect(() => controller.setUser(user))
  $effect(() => controller.setCollapseBelow(collapseBelow))
  $effect(() => controller.setPhone(phone))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<aside data-slot="sidebar" data-us="" bind:this={root} data-variant={view.variant} data-side={view.side} data-submenu={view.submenu} data-collapsed={view.collapsed ? '' : undefined} data-hidden={view.hidden} data-narrow={view.narrow} data-drawer={view.drawer} class={className}>
  <div data-slot="sidebar-head">
    {#if view.workspaces.length}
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
    {:else}
      {#if view.brand}
        <span data-slot="sidebar-brand">
          <span data-slot="sidebar-face" aria-hidden="true">
            {#if controller.icon((view.logo || view.brand.slice(0, 1))).path}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={controller.icon((view.logo || view.brand.slice(0, 1))).path}></path>
              </svg>
            {:else}
              {#if controller.icon((view.logo || view.brand.slice(0, 1))).src}
                <img alt="" src={controller.icon((view.logo || view.brand.slice(0, 1))).src} />
              {:else}
                {controller.icon((view.logo || view.brand.slice(0, 1))).text}
              {/if}
            {/if}
          </span>
          <b>{view.brand}</b>
        </span>
      {/if}
    {/if}
    {#if view.canToggle}
      <button type="button" data-slot="sidebar-toggle" aria-label={view.toggleLabel} data-tip={view.toggleLabel} aria-expanded={view.expanded ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
    {/if}
  </div>
  {#if view.search}
    <label data-slot="sidebar-search" data-tip={view.search}>
      <input type="text" autocomplete="off" placeholder={view.search} aria-label={view.search} />
    </label>
  {/if}
  <nav data-slot="sidebar-nav" aria-label="Main">
    <span data-slot="sidebar-pill" aria-hidden="true"></span>
    {#each view.groups as group (group.id)}
      <div data-slot="sidebar-group" data-closed={group.closed ? '' : undefined}>
        {#if group.collapsible}
          <button type="button" data-slot="sidebar-label" aria-expanded={group.closed ? 'false' : 'true'} onclick={() => controller.fold(group.id, group.closed)}>
            {group.label}
            <span data-slot="sidebar-caret" aria-hidden="true"></span>
          </button>
        {:else}
          {#if group.label}
            <p data-slot="sidebar-label">{group.label}</p>
          {/if}
        {/if}
        <div data-slot="sidebar-list" inert={group.closed}>
          <ul>
            {#each group.rows as row (row.id)}
              <li data-slot="sidebar-item" data-value={row.id} data-open={row.open ? '' : undefined}>
                {#if row.href}
                  <a data-slot="sidebar-link" href={row.href} aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onclick={() => controller.select(row.id)}>
                    <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row.tint ? '' : undefined} style:--sidebar-tint={row.tint || 'transparent'}>
                      {#if controller.icon(row.icon).path}
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row.icon).path}></path></svg>
                      {:else}
                        {#if controller.icon(row.icon).src}
                          <img alt="" src={controller.icon(row.icon).src} />
                        {:else}
                          {controller.icon(row.icon).text}
                        {/if}
                      {/if}
                      {#if row.status}
                        <i data-slot="sidebar-status" data-status={row.status}></i>
                      {/if}
                    </span>
                    <span data-slot="sidebar-text">{row.label}</span>
                    {#if row.hint}
                      <span data-slot="sidebar-hint">{row.hint}</span>
                    {/if}
                    {#if row.badge}
                      <span data-slot="sidebar-badge">{row.badge}</span>
                    {/if}
                    {#if row.hasChildren}
                      <span data-slot="sidebar-caret" aria-hidden="true"></span>
                    {/if}
                  </a>
                {:else}
                  <button type="button" data-slot="sidebar-link" aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onclick={() => controller.select(row.id)}>
                    <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row.tint ? '' : undefined} style:--sidebar-tint={row.tint || 'transparent'}>
                      {#if controller.icon(row.icon).path}
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row.icon).path}></path></svg>
                      {:else}
                        {#if controller.icon(row.icon).src}
                          <img alt="" src={controller.icon(row.icon).src} />
                        {:else}
                          {controller.icon(row.icon).text}
                        {/if}
                      {/if}
                      {#if row.status}
                        <i data-slot="sidebar-status" data-status={row.status}></i>
                      {/if}
                    </span>
                    <span data-slot="sidebar-text">{row.label}</span>
                    {#if row.hint}
                      <span data-slot="sidebar-hint">{row.hint}</span>
                    {/if}
                    {#if row.badge}
                      <span data-slot="sidebar-badge">{row.badge}</span>
                    {/if}
                    {#if row.hasChildren}
                      <span data-slot="sidebar-caret" aria-hidden="true"></span>
                    {/if}
                  </button>
                {/if}
                {#if row.action}
                  <button type="button" data-slot="sidebar-action" aria-label={row.action + ': ' + row.label} onclick={() => controller.act(row.id)}></button>
                {/if}
                {#if row.hasChildren}
                  <div data-slot="sidebar-sub" inert={!(row.open)}>
                    <button type="button" data-slot="sidebar-back" onclick={() => controller.expand(row.id)}>{row.label}</button>
                    <ul>
                      {#each row.children as child (child.id)}
                        <li>
                          {#if child.href}
                            <a data-slot="sidebar-sublink" href={child.href} aria-current={child.active ? 'page' : undefined} onclick={() => controller.select(child.id)}>
                              <span data-slot="sidebar-text">{child.label}</span>
                              {#if child.badge}
                                <span data-slot="sidebar-badge">{child.badge}</span>
                              {/if}
                            </a>
                          {:else}
                            <button type="button" data-slot="sidebar-sublink" aria-current={child.active ? 'page' : undefined} onclick={() => controller.select(child.id)}>
                              <span data-slot="sidebar-text">{child.label}</span>
                              {#if child.badge}
                                <span data-slot="sidebar-badge">{child.badge}</span>
                              {/if}
                            </button>
                          {/if}
                        </li>
                      {/each}
                    </ul>
                  </div>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      </div>
    {/each}
    <p data-slot="sidebar-empty" role="status">Nothing found</p>
  </nav>
  {#if view.userName}
    <div data-slot="sidebar-foot">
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
  {/if}
  {#if view.resizable}
    <div data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" aria-valuenow={view.width} aria-valuemin={view.minWidth} aria-valuemax={view.maxWidth}></div>
  {/if}
  <span data-slot="sidebar-tip" aria-hidden="true"></span>
</aside>
