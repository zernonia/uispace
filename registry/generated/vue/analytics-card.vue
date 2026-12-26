<script setup lang="ts">
// Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A compact card with one headline number and its change, over a small dot map of where it comes from.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAnalyticsCard, type MapPoint, type GeoInput } from '@uispace/maps/blocks/analytics-card'
import DotMap from './dot-map.vue'

const props = defineProps<{ label?: string; value: number; previous?: number; period?: string; geo: GeoInput; points: MapPoint[] }>()

const controller = createAnalyticsCard({
  label: props.label,
  value: props.value,
  previous: props.previous,
  period: props.period,
  geo: props.geo,
  points: props.points,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.previous, (value) => controller.setPrevious(value))
watch(() => props.period, (value) => controller.setPeriod(value))
watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.points, (value) => controller.setPoints(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'analytics-card', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <article data-slot="analytics-card" data-us="" ref="root">
    <header data-slot="analytics-card-head">
      <small>{{ state.label }}</small>
      <p>
        <b>{{ state.value }}</b>
        <span v-if="state.delta" data-slot="analytics-card-delta" :data-dir="state.dir">
          <span aria-hidden="true">{{ state.delta }}</span>
          <span data-slot="sr-only">{{ state.deltaText }}</span>
        </span>
      </p>
      <small v-if="state.period" data-slot="analytics-card-period">vs {{ state.period }} · {{ state.places }}</small>
    </header>
    <div data-slot="analytics-card-map">
      <DotMap :geo="state.geo" :points="state.points" :top="0" :spacing="11" />
    </div>
  </article>
</template>
