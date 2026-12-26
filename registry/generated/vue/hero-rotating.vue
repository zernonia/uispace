<script setup lang="ts">
// Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroRotating } from '@uispace/core/blocks/hero-rotating'

const props = defineProps<{ title: string; words: string[]; subtitle?: string; primary?: string; secondary?: string; interval?: number }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }] }>()

const controller = createHeroRotating({
  title: props.title,
  words: props.words,
  subtitle: props.subtitle,
  primary: props.primary,
  secondary: props.secondary,
  interval: props.interval,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.words, (value) => controller.setWords(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.interval, (value) => controller.setInterval(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-rotating', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-rotating" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-rotating-layout">
      <h1>
        <span aria-hidden="true">
          {{ state.title }}

          <span data-slot="hero-rotating-words">
            <span v-for="w in state.words" :key="w.id" data-slot="hero-rotating-word" :data-active="w.active ? '' : undefined" :data-leaving="w.leaving ? '' : undefined">{{ w.text }}</span>
          </span>
        </span>
        <span data-slot="sr-only">{{ state.title + ' ' + state.current }}</span>
      </h1>
      <p>{{ state.subtitle }}</p>
      <div data-slot="hero-rotating-actions">
        <button type="button" data-slot="button" data-variant="solid" @click="controller.act('primary')">{{ state.primary }}</button>
        <button v-if="state.secondary" type="button" data-slot="button" data-variant="outline" @click="controller.act('secondary')">{{ state.secondary }}</button>
      </div>
    </div>
  </section>
</template>
