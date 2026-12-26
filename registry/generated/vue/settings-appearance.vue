<script setup lang="ts">
// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsAppearance } from '@uispace/core/blocks/settings-appearance'
import ThemeToggle from './theme-toggle.vue'
import BlossomPicker from './blossom-picker.vue'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ heading?: string; subheading?: string; dark?: boolean; selected?: number }>(), { dark: undefined })
const emit = defineEmits<{ change: [event: { dark: boolean; accent: string }] }>()

const controller = createSettingsAppearance({
  heading: props.heading,
  subheading: props.subheading,
  dark: props.dark,
  selected: props.selected,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.dark, (value) => controller.setDark(value))
watch(() => props.selected, (value) => controller.setSelected(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-appearance', controller: controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-appearance" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="settings-appearance-grid">
      <article data-slot="block-panel" data-panel="theme">
        <header data-slot="block-panel-head"><h3>Theme</h3></header>
        <div data-slot="settings-appearance-mode">
          <ThemeToggle :dark="state.dark" @change="controller.mode($event.dark)" />
          <p><b>{{ state.mode }}</b><small>{{ state.modeText }}</small></p>
        </div>
        <div data-slot="settings-appearance-preview" :data-dark="state.dark ? '' : undefined" :style="{ '--accent': state.accent }">
          <header><i></i><b>Weekly report</b><span>Share</span></header>
          <div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          <p>Sign-ups are up 12% on last week.</p>
        </div>
      </article>
      <article data-slot="block-panel" data-panel="accent">
        <header data-slot="block-panel-head"><h3>Accent</h3></header>
        <BlossomPicker :selected="state.selected" @change="controller.accent($event.hex)" />
      </article>
    </div>
  </section>
</template>
