<script setup lang="ts">
// Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
// Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStatsCards, type StatCard } from '@uispace/core/blocks/stats-cards'

const props = defineProps<{ heading?: string; items: StatCard[] }>()

const controller = createStatsCards({
  heading: props.heading,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'stats-cards', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="stats-cards" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2></header>
    <ul data-slot="stats-cards-list">
      <li v-for="c in state.items" :key="c.id" data-slot="stats-cards-card" :style="{ '--i': c.index }">
        <p data-slot="stats-cards-label">{{ c.label }}</p>
        <p data-slot="stats-cards-value">
          <span data-slot="sr-only">{{ c.final }}</span>
          <span aria-hidden="true">{{ c.text }}</span>
        </p>
        <p data-slot="stats-cards-delta" :data-up="c.up ? '' : undefined">
          <span aria-hidden="true">{{ c.delta }}</span>
          <span data-slot="sr-only">{{ c.deltaLabel }}</span>
        </p>
        <svg data-slot="stats-cards-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
          <path data-slot="stats-cards-area" :d="c.area"></path>
          <path data-slot="stats-cards-line" :d="c.path"></path>
        </svg>
      </li>
    </ul>
  </section>
</template>
