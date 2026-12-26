<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ groups?: SidebarGroup[]; value?: string; collapsed?: boolean; collapseBelow?: number }>(), { collapsed: undefined })
const emit = defineEmits<{ valueChange: [event: { value: string }]; collapsedChange: [event: { collapsed: boolean }] }>()

const controller = createSidebar({
  groups: props.groups,
  value: props.value,
  collapsed: props.collapsed,
  collapseBelow: props.collapseBelow,
  onValueChange: (event) => emit('valueChange', event),
  onCollapsedChange: (event) => emit('collapsedChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.collapsed, (value) => controller.setCollapsed(value))
watch(() => props.collapseBelow, (value) => controller.setCollapseBelow(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <aside data-slot="sidebar" data-us="" ref="root" :data-collapsed="state.collapsed ? '' : undefined" :data-narrow="state.narrow">
    <div data-slot="sidebar-head">
      <span data-slot="sidebar-brand"><i aria-hidden="true"></i><b>Northwind</b></span>
      <button type="button" data-slot="sidebar-toggle" :aria-label="state.toggleLabel" :aria-expanded="state.expanded ? 'true' : 'false'" @click="controller.toggle()"></button>
    </div>
    <nav data-slot="sidebar-nav" aria-label="Main">
      <span data-slot="sidebar-pill" aria-hidden="true"></span>
      <div v-for="group in state.groups" :key="group.id" data-slot="sidebar-group">
        <p data-slot="sidebar-label">{{ group.label }}</p>
        <ul>
          <li v-for="row in group.rows" :key="row.id" data-slot="sidebar-item" :data-open="row.open ? '' : undefined">
            <button type="button" data-slot="sidebar-link" :title="row.label" :aria-current="row.active && !row.hasChildren ? 'page' : undefined" :aria-expanded="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" :data-active="row.active ? '' : undefined" @click="controller.select(row.id)">
              <span data-slot="sidebar-icon" aria-hidden="true">{{ row.icon }}</span>
              <span data-slot="sidebar-text">{{ row.label }}</span>
              <span v-if="row.badge" data-slot="sidebar-badge">{{ row.badge }}</span>
              <span v-if="row.hasChildren" data-slot="sidebar-caret" aria-hidden="true"></span>
            </button>
            <div v-if="row.hasChildren" data-slot="sidebar-sub">
              <ul>
                <li v-for="child in row.children" :key="child.id">
                  <button type="button" data-slot="sidebar-sublink" :aria-current="child.active ? 'page' : undefined" :tabindex="row.open ? 0 : -1" @click="controller.select(child.id)">{{ child.label }}</button>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>
