<script setup lang="ts">
// Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroSplit } from '@uispace/core/blocks/hero-split'

const props = defineProps<{ title: string; subtitle?: string; points?: string[]; cta?: string; image?: string; alt?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' }] }>()

const controller = createHeroSplit({
  title: props.title,
  subtitle: props.subtitle,
  points: props.points,
  cta: props.cta,
  image: props.image,
  alt: props.alt,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.cta, (value) => controller.setCta(value))
watch(() => props.image, (value) => controller.setImage(value))
watch(() => props.alt, (value) => controller.setAlt(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-split', controller: controller, agent: {'actions':{'act':'Follow the call to action.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-split" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-split-layout">
      <div data-slot="hero-split-copy">
        <h1 data-slot="hero-split-title">{{ state.title }}</h1>
        <p data-slot="hero-split-subtitle">{{ state.subtitle }}</p>
        <ul data-slot="hero-split-points">
          <li v-for="p in state.points" :key="p.id" :style="{ '--i': p.index }">{{ p.text }}</li>
        </ul>
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act()">{{ state.cta }}</button>
      </div>
      <template v-if="state.image">
        <img data-slot="hero-split-image" draggable="false" decoding="async" :src="state.image" :alt="state.alt" />
      </template>
      <template v-else>
        <div data-slot="hero-split-art" aria-hidden="true">
          <div data-slot="hero-split-stack">
            <div data-slot="hero-split-card" data-layer="back"></div>
            <div data-slot="hero-split-card" data-layer="mid"><i></i><i></i><i></i></div>
            <div data-slot="hero-split-card" data-layer="front">
              <b>Revenue</b>
              <strong>$48,210</strong>
              <span data-slot="hero-split-spark"></span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>
