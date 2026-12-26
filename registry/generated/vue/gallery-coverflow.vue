<script setup lang="ts">
// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import Coverflow from './coverflow.vue'

const props = defineProps<{ heading?: string; subheading?: string; items: GalleryItem[] }>()
const emit = defineEmits<{ change: [event: { id: string; index: number }] }>()

const controller = createGalleryCoverflow({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="gallery-coverflow" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <Coverflow :items="state.items" @change="controller.at($event.index)" />
    <div data-slot="gallery-coverflow-caption" aria-live="polite">
      <small>{{ state.counter }} · {{ state.meta }}</small>
      <h3>{{ state.title }}</h3>
      <p>{{ state.text }}</p>
    </div>
  </section>
</template>
