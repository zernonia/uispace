<script setup lang="ts">
// Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
// Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStoreLocator, type StoreLocation } from '@uispace/maps/blocks/store-locator'
import InputGroup from './input-group.vue'
import TileMap from './tile-map.vue'

const props = defineProps<{ heading?: string; subheading?: string; stores: StoreLocation[]; query?: string; selected?: string }>()
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createStoreLocator({
  heading: props.heading,
  subheading: props.subheading,
  stores: props.stores,
  query: props.query,
  selected: props.selected,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.stores, (value) => controller.setStores(value))
watch(() => props.query, (value) => controller.setQuery(value))
watch(() => props.selected, (value) => controller.setSelected(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'store-locator', controller: controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="store-locator" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="store-locator-grid">
      <div data-slot="store-locator-side">
        <InputGroup placeholder="Search by name or street" type="search" :value="state.query" @valueChange="controller.search($event.value)" />
        <p data-slot="block-note" role="status">{{ state.count }}</p>
        <ul data-slot="store-locator-list">
          <li v-for="s in state.rows" :key="s.id">
            <button type="button" :aria-pressed="s.on ? 'true' : 'false'" @click="controller.select(s.id)">
              <span>
                <b>{{ s.name }}</b>
                <small>{{ s.address }}</small>
                <small v-if="s.tags">{{ s.tags }}</small>
              </span>
              <span data-slot="store-locator-hours" :data-open="s.open ? '' : undefined"><b>{{ s.openText }}</b><small>{{ s.hours }}</small></span>
            </button>
          </li>
        </ul>
        <p v-if="state.empty" data-slot="store-locator-empty">No store matches. Try a street or a neighbourhood.</p>
      </div>
      <TileMap :markers="state.markers" :selected="state.selected" @select="controller.select($event.id)" />
    </div>
  </section>
</template>
