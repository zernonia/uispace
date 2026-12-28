<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'
  import { setSidebarContext } from './sidebar-context'

  let { groups, value, variant, side, collapsed, collapse, submenu, resizable, width, minWidth, maxWidth, shortcut, brand, logo, search, workspaces, workspace, user, collapseBelow, phone, onvaluechange, oncollapsedchange, onwidthchange, onworkspacechange, onaction, children, class: className }: {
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
    children?: Snippet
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
  setSidebarContext({ controller, get state() { return (view) } })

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
  {@render children?.()}
  <span data-slot="sidebar-tip" aria-hidden="true"></span>
</aside>
