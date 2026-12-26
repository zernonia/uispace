<script setup lang="ts">
// Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
import { nextTick, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'

const props = defineProps<{ items: SortableItem[] }>()
const emit = defineEmits<{ reorder: [event: { items: SortableItem[]; item: SortableItem; from: number; to: number }] }>()

const controller = createSortableList({
  items: props.items,
  onReorder: (event) => emit('reorder', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sortable-list', controller: controller })
  controller.mount(root.value!, () => nextTick())
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <ul data-slot="sortable-list" data-us="" ref="root">
    <li v-for="item in state.items" :key="item.id" data-slot="sortable-item" :data-id="item.id">
      <button type="button" data-slot="sortable-handle" :aria-label="'Move ' + item.label + ' (Alt+Arrow keys)'"></button>
      <img v-if="item.image" data-slot="sortable-image" alt="" draggable="false" decoding="async" :src="item.image ?? ''" />
      <span data-slot="sortable-label">{{ item.label }}</span>
      <span v-if="item.meta" data-slot="sortable-meta">{{ item.meta ?? '' }}</span>
    </li>
  </ul>
</template>
