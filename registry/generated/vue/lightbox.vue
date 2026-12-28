<script setup lang="ts">
// Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
import { nextTick, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'

const props = defineProps<{ items: LightboxItem[] }>()
const emit = defineEmits<{ openChange: [event: { item: LightboxItem; open: boolean }] }>()

const controller = createLightbox({
  items: props.items,
  onOpenChange: (event) => emit('openChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'lightbox', controller: controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
  controller.mount(root.value!, () => nextTick())
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="lightbox" data-us="" ref="root">
    <div data-slot="lightbox-grid">
      <div v-for="item in state.items" :key="item.id" data-slot="lightbox-cell" :data-id="item.id">
        <button v-if="!state.isOpen || state.current.id !== item.id" type="button" data-slot="lightbox-tile" :aria-label="item.title" @click="controller.open(item.id)" :style="{ '--lightbox-color': item.color }">
          <img v-if="item.src" alt="" draggable="false" :src="item.src" />
        </button>
      </div>
    </div>
    <div v-if="state.isOpen" data-slot="lightbox-overlay" role="dialog" aria-modal="true" :aria-label="state.current.title">
      <div data-slot="lightbox-backdrop" aria-hidden="true" @click="controller.close()"></div>
      <figure data-slot="lightbox-photo" :style="{ '--lightbox-color': state.current.color }">
        <img v-if="state.current.src" draggable="false" :src="state.current.src" :alt="state.current.title" />
        <figcaption data-slot="lightbox-caption">{{ state.current.title }}</figcaption>
      </figure>
      <button type="button" data-slot="lightbox-close" aria-label="Close" @click="controller.close()">×</button>
    </div>
  </div>
</template>
