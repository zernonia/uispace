<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.
  import { onMount, untrack } from 'svelte'
  import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

  let { groups, value, collapsed, collapseBelow, onvaluechange, oncollapsedchange, class: className }: {
    groups?: SidebarGroup[]
    value?: string
    collapsed?: boolean
    collapseBelow?: number
    onvaluechange?: (event: { value: string }) => void
    oncollapsedchange?: (event: { collapsed: boolean }) => void
    class?: string
  } = $props()

  const controller = createSidebar({
    groups: untrack(() => groups),
    value: untrack(() => value),
    collapsed: untrack(() => collapsed),
    collapseBelow: untrack(() => collapseBelow),
    onValueChange: (event) => onvaluechange?.(event),
    onCollapsedChange: (event) => oncollapsedchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setCollapsed(collapsed))
  $effect(() => controller.setCollapseBelow(collapseBelow))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<aside data-slot="sidebar" data-us="" bind:this={root} data-collapsed={view.collapsed ? '' : undefined} data-narrow={view.narrow} class={className}>
  <div data-slot="sidebar-head">
    <span data-slot="sidebar-brand"><i aria-hidden="true"></i><b>Northwind</b></span>
    <button type="button" data-slot="sidebar-toggle" aria-label={view.toggleLabel} aria-expanded={view.expanded ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
  </div>
  <nav data-slot="sidebar-nav" aria-label="Main">
    <span data-slot="sidebar-pill" aria-hidden="true"></span>
    {#each view.groups as group (group.id)}
      <div data-slot="sidebar-group">
        <p data-slot="sidebar-label">{group.label}</p>
        <ul>
          {#each group.rows as row (row.id)}
            <li data-slot="sidebar-item" data-open={row.open ? '' : undefined}>
              <button type="button" data-slot="sidebar-link" title={row.label} aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onclick={() => controller.select(row.id)}>
                <span data-slot="sidebar-icon" aria-hidden="true">{row.icon}</span>
                <span data-slot="sidebar-text">{row.label}</span>
                {#if row.badge}
                  <span data-slot="sidebar-badge">{row.badge}</span>
                {/if}
                {#if row.hasChildren}
                  <span data-slot="sidebar-caret" aria-hidden="true"></span>
                {/if}
              </button>
              {#if row.hasChildren}
                <div data-slot="sidebar-sub">
                  <ul>
                    {#each row.children as child (child.id)}
                      <li>
                        <button type="button" data-slot="sidebar-sublink" aria-current={child.active ? 'page' : undefined} tabindex={row.open ? 0 : -1} onclick={() => controller.select(child.id)}>{child.label}</button>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </nav>
</aside>
