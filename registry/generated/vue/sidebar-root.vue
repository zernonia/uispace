<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'
import { provideSidebarContext } from './sidebar-context'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ groups?: SidebarGroup[]; value?: string; variant?: SidebarVariant; side?: 'left' | 'right'; collapsed?: boolean; collapse?: 'icons' | 'hidden' | 'none'; submenu?: 'unfold' | 'drill'; resizable?: boolean; width?: number; minWidth?: number; maxWidth?: number; shortcut?: string; brand?: string; logo?: string; search?: string; workspaces?: SidebarChoice[]; workspace?: string; user?: SidebarUser; collapseBelow?: number; phone?: 'bar' | 'drawer' }>(), { collapsed: undefined, resizable: undefined })
const emit = defineEmits<{ valueChange: [event: SidebarChange]; collapsedChange: [event: { collapsed: boolean }]; widthChange: [event: { width: number }]; workspaceChange: [event: { value: string }]; action: [event: { value: string; from: 'item' | 'account' }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createSidebar({
  groups: props.groups,
  value: props.value,
  variant: props.variant,
  side: props.side,
  collapsed: props.collapsed,
  collapse: props.collapse,
  submenu: props.submenu,
  resizable: props.resizable,
  width: props.width,
  minWidth: props.minWidth,
  maxWidth: props.maxWidth,
  shortcut: props.shortcut,
  brand: props.brand,
  logo: props.logo,
  search: props.search,
  workspaces: props.workspaces,
  workspace: props.workspace,
  user: props.user,
  collapseBelow: props.collapseBelow,
  phone: props.phone,
  onValueChange: (event) => emit('valueChange', event),
  onCollapsedChange: (event) => emit('collapsedChange', event),
  onWidthChange: (event) => emit('widthChange', event),
  onWorkspaceChange: (event) => emit('workspaceChange', event),
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
provideSidebarContext({ controller, state })

watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.variant, (value) => controller.setVariant(value))
watch(() => props.side, (value) => controller.setSide(value))
watch(() => props.collapsed, (value) => controller.setCollapsed(value))
watch(() => props.collapse, (value) => controller.setCollapse(value))
watch(() => props.submenu, (value) => controller.setSubmenu(value))
watch(() => props.resizable, (value) => controller.setResizable(value))
watch(() => props.width, (value) => controller.setWidth(value))
watch(() => props.minWidth, (value) => controller.setMinWidth(value))
watch(() => props.maxWidth, (value) => controller.setMaxWidth(value))
watch(() => props.shortcut, (value) => controller.setShortcut(value))
watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.logo, (value) => controller.setLogo(value))
watch(() => props.search, (value) => controller.setSearch(value))
watch(() => props.workspaces, (value) => controller.setWorkspaces(value))
watch(() => props.workspace, (value) => controller.setWorkspace(value))
watch(() => props.user, (value) => controller.setUser(value))
watch(() => props.collapseBelow, (value) => controller.setCollapseBelow(value))
watch(() => props.phone, (value) => controller.setPhone(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <aside data-slot="sidebar" data-us="" ref="root" :data-variant="state.variant" :data-side="state.side" :data-submenu="state.submenu" :data-collapsed="state.collapsed ? '' : undefined" :data-hidden="state.hidden" :data-narrow="state.narrow" :data-drawer="state.drawer">
    <slot>

    </slot>
    <span data-slot="sidebar-tip" aria-hidden="true"></span>
  </aside>
</template>
