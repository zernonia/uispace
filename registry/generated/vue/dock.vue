<script setup lang="ts">
// Generated from registry/dock/dock.spec.mjs: edit the spec, then run `pnpm generate`.
// A macOS-style dock: icons swell as the pointer passes and push their neighbours aside; a click bounces.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDock, type DockItem } from '@uispace/core/dock'

const props = defineProps<{ items: DockItem[] }>()
const emit = defineEmits<{ select: [event: { item: DockItem }] }>()

const controller = createDock({
  items: props.items,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dock', controller: controller, agent: {'actions':{'select':'Choose a dock item: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <nav data-slot="dock" data-us="" ref="root">
    <button v-for="item in state.items" :key="item.id" type="button" data-slot="dock-item" :data-id="item.id" :aria-label="item.label" @click="controller.select(item.id)" :style="{ '--dock-color': item.color }">
      <span data-slot="dock-icon" aria-hidden="true">{{ item.icon }}</span>
      <span data-slot="dock-label" aria-hidden="true">{{ item.label }}</span>
    </button>
  </nav>
</template>
