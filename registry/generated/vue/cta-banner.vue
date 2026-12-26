<script setup lang="ts">
// Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
// A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCtaBanner } from '@uispace/core/blocks/cta-banner'

const props = defineProps<{ title: string; subtitle?: string; primary?: string; secondary?: string }>()
const emit = defineEmits<{ action: [event: { action: 'primary' | 'secondary' }] }>()

const controller = createCtaBanner({
  title: props.title,
  subtitle: props.subtitle,
  primary: props.primary,
  secondary: props.secondary,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cta-banner', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="cta-banner" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="cta-banner-panel">
      <h2>{{ state.title }}</h2>
      <p>{{ state.subtitle }}</p>
      <div data-slot="cta-banner-actions">
        <button type="button" data-slot="cta-banner-primary" @click="controller.act('primary')">{{ state.primary }}</button>
        <button v-if="state.secondary" type="button" data-slot="cta-banner-secondary" @click="controller.act('secondary')">{{ state.secondary }}</button>
      </div>
    </div>
  </section>
</template>
