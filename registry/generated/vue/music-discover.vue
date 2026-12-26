<script setup lang="ts">
// Generated from registry/music-discover/music-discover.spec.mjs: edit the spec, then run `pnpm generate`.
// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMusicDiscover, type SwipeDeckItem } from '@uispace/core/blocks/music-discover'
import SwipeDeck from './swipe-deck.vue'
import PinList from './pin-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; albums: SwipeDeckItem[] }>()
const emit = defineEmits<{ keep: [event: { id: string }] }>()

const controller = createMusicDiscover({
  heading: props.heading,
  subheading: props.subheading,
  albums: props.albums,
  onKeep: (event) => emit('keep', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.albums, (value) => controller.setAlbums(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'music-discover', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="music-discover" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="music-discover-grid">
      <div data-slot="music-discover-deck">
        <SwipeDeck :items="state.albums" @swipe="controller.swipe($event.item, $event.dir)" />
        <p data-slot="block-note" aria-live="polite">{{ state.tally }}</p>
      </div>
      <article data-slot="block-panel" data-panel="kept">
        <header data-slot="block-panel-head"><h3>Kept</h3></header>
        <template v-if="state.empty">
          <p data-slot="block-note">Swipe right on something you like.</p>
        </template>
        <template v-else>
          <PinList :items="state.kept" />
        </template>
      </article>
    </div>
  </section>
</template>
