<script setup lang="ts">
// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroCentered, type HeroAction } from '@uispace/core/blocks/hero-centered'

const props = defineProps<{ badge?: string; title: string; subtitle?: string; primary?: string; secondary?: string }>()
const emit = defineEmits<{ action: [event: HeroAction] }>()

const controller = createHeroCentered({
  badge: props.badge,
  title: props.title,
  subtitle: props.subtitle,
  primary: props.primary,
  secondary: props.secondary,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.badge, (value) => controller.setBadge(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-centered', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-centered" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-centered-inner">
      <span v-if="state.badge" data-slot="hero-centered-badge"><i>New</i>{{ state.badge }}</span>
      <h1 data-slot="hero-centered-title" :aria-label="state.title">
        <span v-for="w in state.words" :key="w.id" aria-hidden="true" :style="{ '--i': w.index }">{{ w.word }}</span>
      </h1>
      <p v-if="state.subtitle" data-slot="hero-centered-subtitle">{{ state.subtitle }}</p>
      <div data-slot="hero-centered-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
        <button v-if="state.secondary" type="button" data-slot="button" data-variant="outline" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
      </div>
    </div>
  </section>
</template>
