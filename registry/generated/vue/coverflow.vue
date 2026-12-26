<script setup lang="ts">
// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'

const props = defineProps<{ items: CoverflowItem[] }>()
const emit = defineEmits<{ change: [event: { item: CoverflowItem; index: number }] }>()

const controller = createCoverflow({
  items: props.items,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'coverflow', controller: controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="coverflow" tabindex="0" role="group" aria-roledescription="carousel" data-us="" ref="root">
    <div data-slot="coverflow-stage">
      <div v-for="item in state.items" :key="item.id" data-slot="coverflow-item" role="group" aria-roledescription="slide" :data-id="item.id" :aria-label="item.title" :style="{ '--coverflow-color': item.color }">
        <img v-if="item.image" data-slot="coverflow-image" alt="" draggable="false" decoding="async" :src="item.image" />
        <span data-slot="coverflow-title">{{ item.title }}</span>
      </div>
    </div>
    <p data-slot="coverflow-caption" aria-live="polite">{{ state.current.title }}</p>
  </div>
</template>
