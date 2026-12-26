<script setup lang="ts">
// Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroSearch } from '@uispace/core/blocks/hero-search'

const props = defineProps<{ heading: string; subheading?: string; examples?: string[]; popular?: string[]; button?: string }>()
const emit = defineEmits<{ search: [event: { query: string }] }>()

const controller = createHeroSearch({
  heading: props.heading,
  subheading: props.subheading,
  examples: props.examples,
  popular: props.popular,
  button: props.button,
  onSearch: (event) => emit('search', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.examples, (value) => controller.setExamples(value))
watch(() => props.popular, (value) => controller.setPopular(value))
watch(() => props.button, (value) => controller.setButton(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-search', controller: controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-search" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <h1>{{ state.heading }}</h1>
    <p data-slot="hero-search-sub">{{ state.subheading }}</p>
    <form data-slot="hero-search-form" role="search">
      <span data-slot="hero-search-icon" aria-hidden="true"></span>
      <input type="search" name="q" aria-label="Search" autocomplete="off" :placeholder="state.hint" />
      <button type="submit" data-slot="button" data-variant="solid">{{ state.button }}</button>
    </form>
    <div data-slot="hero-search-popular">
      <span>Popular:</span>
      <button v-for="p in state.popular" :key="p.id" type="button" @click="controller.pick(p.q)" :style="{ '--i': p.i }">{{ p.q }}</button>
    </div>
    <p data-slot="hero-search-result" aria-live="polite">
      <span v-if="state.searched">Searching for “{{ state.searched }}”…</span>
    </p>
  </section>
</template>
