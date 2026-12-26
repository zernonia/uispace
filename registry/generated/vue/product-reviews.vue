<script setup lang="ts">
// Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
import RatingSummary from './rating-summary.vue'

const props = defineProps<{ heading?: string; subheading?: string; reviews: ReviewItem[] }>()
const emit = defineEmits<{ filter: [event: { stars: number | null }] }>()

const controller = createProductReviews({
  heading: props.heading,
  subheading: props.subheading,
  reviews: props.reviews,
  onFilter: (event) => emit('filter', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.reviews, (value) => controller.setReviews(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'product-reviews', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="product-reviews" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="product-reviews-grid">
      <RatingSummary :counts="state.counts" @filter="controller.filter($event.stars)" />
      <div data-slot="product-reviews-list">
        <p data-slot="block-note" aria-live="polite">{{ state.filterText }}</p>
        <ul>
          <li v-for="r in state.shown" :key="r.id" data-slot="product-reviews-item">
            <header>
              <span data-slot="social-post-avatar" aria-hidden="true">
                <img v-if="r.avatar" alt="" decoding="async" :src="r.avatar" />
                {{ r.initials }}
              </span>
              <div><b>{{ r.name }}</b><small>{{ r.date }}</small></div>
              <span data-slot="product-reviews-stars" role="img" :aria-label="r.starsLabel">{{ r.stars }}</span>
            </header>
            <h3>{{ r.title }}</h3>
            <p>{{ r.text }}</p>
          </li>
        </ul>
        <p v-if="state.empty" data-slot="block-note">No reviews with that rating yet.</p>
      </div>
    </div>
  </section>
</template>
