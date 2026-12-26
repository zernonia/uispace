<script setup lang="ts">
// Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
// A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createQuakeWatch, type MapPoint } from '@uispace/maps/blocks/quake-watch'
import ToggleGroup from './toggle-group.vue'
import HeatmapMap from './heatmap-map.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; points: MapPoint[]; label?: string; thresholds?: number[]; minimum?: number }>()
const emit = defineEmits<{ filter: [event: { minimum: number }] }>()

const controller = createQuakeWatch({
  heading: props.heading,
  subheading: props.subheading,
  points: props.points,
  label: props.label,
  thresholds: props.thresholds,
  minimum: props.minimum,
  onFilter: (event) => emit('filter', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.thresholds, (value) => controller.setThresholds(value))
watch(() => props.minimum, (value) => controller.setMinimum(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'quake-watch', controller: controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="quake-watch" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="quake-watch-bar">
      <ToggleGroup :items="state.filters" :value="state.filter" @valueChange="controller.filter($event.value)" />
      <small>{{ state.count }}</small>
    </div>
    <div data-slot="quake-watch-grid">
      <article data-slot="block-panel" data-panel="map">
        <header data-slot="block-panel-head"><h3>Where the ground shook</h3></header>
        <HeatmapMap :points="state.points" :label="state.label" :globe="true" :format="state.format" />
      </article>
      <article data-slot="block-panel" data-panel="strongest">
        <header data-slot="block-panel-head"><h3>Strongest</h3></header>
        <p v-if="state.strongestTitle" data-slot="block-note">{{ state.strongestTitle }}</p>
        <BarList value-label="Magnitude" :data="state.strongest" :limit="6" :format="state.format" />
      </article>
    </div>
  </section>
</template>
