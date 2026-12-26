<script setup lang="ts">
// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'

const props = defineProps<{ heading?: string; items: FeatureRow[] }>()

const controller = createFeaturesAlternating({
  heading: props.heading,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-alternating', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-alternating" data-block="" data-us="" ref="root">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2></header>
    <div data-slot="features-alternating-list">
      <article v-for="r in state.rows" :key="r.id" data-slot="features-alternating-row" :data-id="r.id" :data-flip="r.flip ? '' : undefined" :data-visible="r.visible ? '' : undefined">
        <div data-slot="features-alternating-copy">
          <p v-if="r.eyebrow" data-slot="features-alternating-eyebrow">{{ r.eyebrow }}</p>
          <h3>{{ r.title }}</h3>
          <p>{{ r.text }}</p>
          <ul><li v-for="p in r.points" :key="p.id">{{ p.text }}</li></ul>
        </div>
        <template v-if="r.image">
          <img data-slot="features-alternating-image" draggable="false" decoding="async" :src="r.image" :alt="r.alt" />
        </template>
        <template v-else>
          <div data-slot="features-alternating-art" aria-hidden="true">
            <div data-slot="features-alternating-bars">
              <span v-for="b in r.bars" :key="b.id" :style="{ '--h': b.h, '--i': b.i }"></span>
            </div>
          </div>
        </template>
      </article>
    </div>
  </section>
</template>
