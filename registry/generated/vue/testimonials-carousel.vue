<script setup lang="ts">
// Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
// One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTestimonialsCarousel, type Quote } from '@uispace/core/blocks/testimonials-carousel'

const props = defineProps<{ heading?: string; items: Quote[]; interval?: number }>()

const controller = createTestimonialsCarousel({
  heading: props.heading,
  items: props.items,
  interval: props.interval,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.interval, (value) => controller.setInterval(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'testimonials-carousel', controller: controller, agent: {'actions':{'next':'Show the next quote.','prev':'Show the quote before.','show':'Show one quote by its index.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="testimonials-carousel" data-block="" aria-roledescription="carousel" aria-label="Testimonials" data-us="" ref="root" :data-direction="state.direction">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2></header>
    <div data-slot="testimonials-carousel-stage" :aria-live="state.live">
      <div v-for="q in state.items" :key="q.id" data-slot="testimonials-carousel-slide" role="group" aria-roledescription="slide" :aria-label="q.label" :data-active="q.active ? '' : undefined">
        <blockquote><p>{{ q.quote }}</p></blockquote>
        <div data-slot="testimonials-carousel-author">
          <span data-slot="testimonials-carousel-avatar" aria-hidden="true">
            <img v-if="q.avatar" data-slot="testimonials-carousel-image" alt="" draggable="false" decoding="async" :src="q.avatar" />
            {{ q.initials }}
          </span>
          <span><strong>{{ q.name }}</strong><span>{{ q.role }}</span></span>
        </div>
      </div>
    </div>
    <div data-slot="testimonials-carousel-controls">
      <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Previous quote" @click="controller.prev()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
      </button>
      <div data-slot="testimonials-carousel-dots">
        <button v-for="q in state.items" :key="q.id" type="button" data-slot="testimonials-carousel-dot" :aria-label="q.dot" :aria-current="q.active ? 'true' : undefined" @click="controller.show(q.n)"></button>
      </div>
      <button type="button" data-slot="testimonials-carousel-arrow" aria-label="Next quote" @click="controller.next()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
      </button>
    </div>
  </section>
</template>
