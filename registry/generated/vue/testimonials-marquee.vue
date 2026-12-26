<script setup lang="ts">
// Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'

const props = defineProps<{ title: string; items: Testimonial[] }>()

const controller = createTestimonialsMarquee({
  title: props.title,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="testimonials-marquee" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2></header>
    <div v-for="row in state.rows" :key="row.id" data-slot="testimonials-marquee-row" :data-row="row.id">
      <ul data-slot="testimonials-marquee-track">
        <li v-for="t in row.cards" :key="t.key" data-slot="testimonials-marquee-card" :aria-hidden="t.copy ? 'true' : undefined">
          <blockquote>{{ t.quote }}</blockquote>
          <footer>
            <span data-slot="testimonials-marquee-avatar" aria-hidden="true">
              <img v-if="t.avatar" data-slot="testimonials-marquee-image" alt="" draggable="false" decoding="async" :src="t.avatar" />
              {{ t.initials }}
            </span>
            <span><b>{{ t.name }}</b><small>{{ t.role }}</small></span>
          </footer>
        </li>
      </ul>
    </div>
  </section>
</template>
