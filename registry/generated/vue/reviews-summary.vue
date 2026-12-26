<script setup lang="ts">
// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'

const props = defineProps<{ heading?: string; reviews: Review[] }>()
const emit = defineEmits<{ helpful: [event: { id: string }] }>()

const controller = createReviewsSummary({
  heading: props.heading,
  reviews: props.reviews,
  onHelpful: (event) => emit('helpful', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.reviews, (value) => controller.setReviews(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'reviews-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="reviews-summary" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <aside data-slot="reviews-summary-side">
      <h2>{{ state.heading }}</h2>
      <p data-slot="reviews-summary-avg">
        <b>{{ state.avg }}</b>
        <span data-slot="reviews-summary-stars" role="img" :aria-label="state.starsLabel" :style="{ '--fill': state.fill }"></span>
        <small>{{ state.total }}</small>
      </p>
      <ul data-slot="reviews-summary-bars">
        <li v-for="b in state.bars" :key="b.id">
          <button type="button" :aria-pressed="b.on ? 'true' : 'false'" @click="controller.filter(b.s)" :style="{ '--pct': b.pct, '--i': b.i }">
            <span aria-hidden="true">{{ b.s }} ★</span>
            <i aria-hidden="true"></i>
            <small aria-hidden="true">{{ b.n }}</small>
            <span data-slot="sr-only">{{ b.label }}</span>
          </button>
        </li>
      </ul>
    </aside>
    <ul data-slot="reviews-summary-list" aria-live="polite">
      <li v-for="r in state.reviews" :key="r.id" data-slot="reviews-summary-review" :style="{ '--i': r.i }">
        <p data-slot="reviews-summary-head">
          <span data-slot="reviews-summary-stars" role="img" :aria-label="r.starsLabel" :style="{ '--fill': r.stars }"></span>
          <b>{{ r.title }}</b>
        </p>
        <p>{{ r.text }}</p>
        <p data-slot="reviews-summary-meta">
          <span>
            {{ r.author }}
             · 
            {{ r.date }}
            <em v-if="r.verified">Verified</em>
          </span>
          <button type="button" :aria-pressed="r.helped ? 'true' : 'false'" @click="controller.helpful(r.id)">{{ r.count }}</button>
        </p>
      </li>
    </ul>
  </section>
</template>
