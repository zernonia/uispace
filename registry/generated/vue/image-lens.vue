<script setup lang="ts">
// Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
// A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createImageLens } from '@uispace/core/image-lens'

const props = defineProps<{ src: string; alt: string; large?: string; zoom?: number; size?: number }>()
const emit = defineEmits<{ zoomChange: [event: { zoom: number }] }>()

const controller = createImageLens({
  src: props.src,
  alt: props.alt,
  large: props.large,
  zoom: props.zoom,
  size: props.size,
  onZoomChange: (event) => emit('zoomChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.alt, (value) => controller.setAlt(value))
watch(() => props.large, (value) => controller.setLarge(value))
watch(() => props.zoom, (value) => controller.setZoom(value))
watch(() => props.size, (value) => controller.setSize(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'image-lens', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="image-lens" tabindex="0" role="group" data-us="" ref="root" :aria-label="state.hint" :data-on="state.on ? '' : undefined">
    <img data-slot="image-lens-picture" draggable="false" decoding="async" :src="state.src" :alt="state.alt" />
    <span data-slot="image-lens-clip" aria-hidden="true">
      <span data-slot="image-lens-glass">
        <img alt="" draggable="false" decoding="async" :src="state.large" />
      </span>
    </span>
    <output data-slot="image-lens-zoom" aria-hidden="true">{{ state.zoom }}×</output>
  </div>
</template>
