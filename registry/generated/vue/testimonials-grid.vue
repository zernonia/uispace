<script setup lang="ts">
// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'

const props = defineProps<{ title: string; subtitle?: string; items: Review[]; limit?: number }>()

const controller = createTestimonialsGrid({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  limit: props.limit,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.limit, (value) => controller.setLimit(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'testimonials-grid', controller: controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="testimonials-grid" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="testimonials-grid-wall">
      <figure v-for="c in state.cards" :key="c.id" data-slot="testimonials-grid-card" :style="{ '--i': c.index }">
        <p data-slot="testimonials-grid-stars">
          <span aria-hidden="true">{{ c.stars }}</span>
          <span data-slot="sr-only">{{ c.rated }}</span>
        </p>
        <blockquote><p>{{ c.quote }}</p></blockquote>
        <figcaption>
          <span data-slot="testimonials-grid-avatar" aria-hidden="true">
            <img v-if="c.avatar" data-slot="testimonials-grid-image" alt="" draggable="false" decoding="async" :src="c.avatar" />
            {{ c.initials }}
          </span>
          <span><strong>{{ c.name }}</strong><span>{{ c.role }}</span></span>
        </figcaption>
      </figure>
    </div>
    <div v-if="state.more" data-slot="testimonials-grid-more">
      <button type="button" data-slot="button" data-variant="outline" @click="controller.showAll()">{{ state.rest }}</button>
    </div>
  </section>
</template>
