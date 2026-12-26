<script setup lang="ts">
// Generated from registry/bento-product/bento-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBentoProduct, type BentoCard } from '@uispace/core/blocks/bento-product'

const props = defineProps<{ eyebrow?: string; title: string; subtitle?: string; cards: BentoCard[] }>()

const controller = createBentoProduct({
  eyebrow: props.eyebrow,
  title: props.title,
  subtitle: props.subtitle,
  cards: props.cards,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.eyebrow, (value) => controller.setEyebrow(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.cards, (value) => controller.setCards(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bento-product', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="bento-product" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="bento-product-head">
      <p v-if="state.eyebrow" data-slot="block-eyebrow">{{ state.eyebrow }}</p>
      <h2>{{ state.title }}</h2>
      <p v-if="state.subtitle">{{ state.subtitle }}</p>
    </header>
    <ul data-slot="bento-product-grid">
      <li v-for="c in state.cards" :key="c.id" data-slot="bento-product-card" :data-kind="c.kind" :style="{ '--i': c.index }">
        <div data-slot="bento-product-ui" aria-hidden="true">
          <div v-if="c.kind === 'metric'" data-slot="bento-product-metric"><b>{{ c.figure }}</b><small>{{ c.caption }}</small></div>
          <div v-if="c.kind === 'bars'" data-slot="bento-product-bars">
            <div>
              <span v-for="b in c.bars" :key="b.id" :data-last="b.last ? '' : undefined" :style="{ '--h': b.h, '--i': b.index }"></span>
            </div>
            <small>{{ c.caption }}</small>
          </div>
          <div v-if="c.kind === 'command'" data-slot="bento-product-command">
            <p data-slot="bento-product-query"><kbd>⌘K</kbd><span>{{ c.typed }}</span><i></i></p>
            <ul>
              <li v-for="l in c.lines" :key="l.id" data-slot="bento-product-line" :data-tone="l.tone" :style="{ '--i': l.index }">
                <i aria-hidden="true">{{ l.avatar }}</i>
                <span>{{ l.label }}</span>
                <small v-if="l.meta">{{ l.meta }}</small>
                <kbd>↵</kbd>
              </li>
            </ul>
          </div>
          <ul v-if="c.kind === 'list' || c.kind === 'activity'" data-slot="bento-product-list">
            <li v-for="l in c.lines" :key="l.id" data-slot="bento-product-line" :data-tone="l.tone" :style="{ '--i': l.index }">
              <i aria-hidden="true">{{ l.avatar }}</i>
              <span>{{ l.label }}</span>
              <small v-if="l.meta">{{ l.meta }}</small>
            </li>
          </ul>
        </div>
        <div data-slot="bento-product-copy">
          <p v-if="c.eyebrow" data-slot="bento-product-eyebrow">{{ c.eyebrow }}</p>
          <h3>{{ c.title }}</h3>
          <p>{{ c.text }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
