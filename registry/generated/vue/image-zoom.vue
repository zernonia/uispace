<script setup lang="ts">
// Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
// Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createImageZoom } from '@uispace/core/image-zoom'

const props = defineProps<{ src: string; alt?: string; zoom?: number }>()

const controller = createImageZoom({
  src: props.src,
  alt: props.alt,
  zoom: props.zoom,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.alt, (value) => controller.setAlt(value))
watch(() => props.zoom, (value) => controller.setZoom(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'image-zoom', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="image-zoom" data-us="" ref="root" :data-active="state.active ? '' : undefined">
    <img data-slot="image-zoom-image" draggable="false" :src="state.src" :alt="state.alt" />
    <div v-if="state.active" data-slot="image-zoom-lens" aria-hidden="true"><span data-slot="image-zoom-level">{{ state.zoom }}×</span></div>
  </div>
</template>
