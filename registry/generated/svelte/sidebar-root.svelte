<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
  import { setSidebarContext } from './sidebar-context'

  let { groups, value, collapsed, collapseBelow, onvaluechange, oncollapsedchange, children, class: className }: {
    groups?: SidebarGroup[]
    value?: string
    collapsed?: boolean
    collapseBelow?: number
    onvaluechange?: (event: { value: string }) => void
    oncollapsedchange?: (event: { collapsed: boolean }) => void
    children?: Snippet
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
  setSidebarContext({ controller, get state() { return (view) } })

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

<aside data-slot="sidebar" data-us="" bind:this={root} data-collapsed={view.collapsed ? '' : undefined} data-narrow={view.narrow} class={className}>{@render children?.()}</aside>
