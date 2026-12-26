<script setup lang="ts">
// Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A list whose rows show a preview card that trails the pointer and leans with its speed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'

const props = defineProps<{ items: PreviewItem[] }>()

const controller = createHoverPreview({
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hover-preview', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="hover-preview" data-us="" ref="root">
    <ul data-slot="hover-preview-list">
      <li v-for="item in state.items" :key="item.id" data-slot="hover-preview-item" :data-id="item.id" :data-active="state.active?.id === item.id ? '' : undefined">
        <span data-slot="hover-preview-title">{{ item.title }}</span>
        <span v-if="item.meta" data-slot="hover-preview-meta">{{ item.meta }}</span>
      </li>
    </ul>
    <div data-slot="hover-preview-card" aria-hidden="true" :data-open="state.open ? '' : undefined" :style="{ '--preview-color': state.current.color }">
      <img v-if="state.current.image" data-slot="hover-preview-image" alt="" draggable="false" decoding="async" :src="state.current.image" />
      <span data-slot="hover-preview-label">{{ state.current.title }}</span>
    </div>
  </div>
</template>
