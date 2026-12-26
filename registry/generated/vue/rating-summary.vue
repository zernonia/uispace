<script setup lang="ts">
// Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRatingSummary } from '@uispace/core/rating-summary'

const props = defineProps<{ counts: number[]; label?: string }>()
const emit = defineEmits<{ filter: [event: { stars: number | null }] }>()

const controller = createRatingSummary({
  counts: props.counts,
  label: props.label,
  onFilter: (event) => emit('filter', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.counts, (value) => controller.setCounts(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'rating-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="rating-summary" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="rating-summary-score">
      <b>{{ state.average }}</b>
      <span data-slot="rating-summary-stars" role="img" :aria-label="state.aria">
        <i v-for="s in state.stars" :key="s.id" :style="{ '--fill': s.fill }"></i>
      </span>
      <small>{{ state.total }}</small>
    </div>
    <ul data-slot="rating-summary-bars">
      <li v-for="r in state.rows" :key="r.stars" :style="{ '--i': r.i }">
        <button type="button" data-slot="rating-summary-row" :aria-pressed="r.on ? 'true' : 'false'" @click="controller.filter(r.stars)">
          <span>{{ r.label }}</span>
          <span data-slot="rating-summary-track" aria-hidden="true">
            <span data-slot="rating-summary-fill" :style="{ '--pct': r.pct }"></span>
          </span>
          <span data-slot="rating-summary-count">{{ r.share }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>
