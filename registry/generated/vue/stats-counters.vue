<script setup lang="ts">
// Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
// Big numbers that count up from zero when the section scrolls into view, each with a label.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'

const props = defineProps<{ heading?: string; subtitle?: string; items: Stat[] }>()

const controller = createStatsCounters({
  heading: props.heading,
  subtitle: props.subtitle,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'stats-counters', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="stats-counters" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subtitle }}</p></header>
    <dl data-slot="stats-counters-list">
      <div v-for="s in state.items" :key="s.id" data-slot="stats-counters-item">
        <dt>{{ s.label }}</dt>
        <dd>
          <span data-slot="sr-only">{{ s.final }}</span>
          <span aria-hidden="true">{{ s.text }}</span>
        </dd>
      </div>
    </dl>
  </section>
</template>
