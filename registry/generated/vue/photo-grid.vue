<script setup lang="ts">
// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPhotoGrid, type LightboxItem } from '@uispace/core/blocks/photo-grid'
import ImageZoom from './image-zoom.vue'
import Lightbox from './lightbox.vue'

const props = defineProps<{ heading?: string; subheading?: string; cover: string; coverAlt?: string; photos: LightboxItem[]; story?: string }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createPhotoGrid({
  heading: props.heading,
  subheading: props.subheading,
  cover: props.cover,
  coverAlt: props.coverAlt,
  photos: props.photos,
  story: props.story,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.cover, (value) => controller.setCover(value))
watch(() => props.coverAlt, (value) => controller.setCoverAlt(value))
watch(() => props.photos, (value) => controller.setPhotos(value))
watch(() => props.story, (value) => controller.setStory(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'photo-grid', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="photo-grid" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="photo-grid-grid">
      <figure data-slot="photo-grid-cover">
        <ImageZoom :src="state.cover" :alt="state.coverAlt" />
        <figcaption>{{ state.story }}</figcaption>
      </figure>
      <div data-slot="photo-grid-rest">
        <Lightbox :items="state.photos" @openChange="controller.open($event.item, $event.open)" />
        <p data-slot="block-note" aria-live="polite">{{ state.viewing }}</p>
      </div>
    </div>
  </section>
</template>
