<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
import { provideSidebarContext } from './sidebar-context'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ groups?: SidebarGroup[]; value?: string; collapsed?: boolean; collapseBelow?: number }>(), { collapsed: undefined })
const emit = defineEmits<{ valueChange: [event: { value: string }]; collapsedChange: [event: { collapsed: boolean }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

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
provideSidebarContext({ controller, state })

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
    <slot>

    </slot>
  </aside>
</template>
