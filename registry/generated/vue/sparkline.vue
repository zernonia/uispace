<script setup lang="ts">
// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSparkline } from '@uispace/core/sparkline'

const props = defineProps<{ data: number[]; label?: string; tone?: 'auto' | 'neutral' | 'up' | 'down'; format?: Intl.NumberFormatOptions }>()

const controller = createSparkline({
  data: props.data,
  label: props.label,
  tone: props.tone,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.tone, (value) => controller.setTone(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sparkline', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="sparkline" role="img" data-us="" ref="root" :aria-label="state.aria" :data-tone="state.tone">
    <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <path data-slot="sparkline-area" :d="state.area"></path>
      <path data-slot="sparkline-line" :d="state.line"></path>
    </svg>
    <span data-slot="sparkline-dot" aria-hidden="true" :style="{ '--x': state.dotX, '--y': state.dotY }"></span>
  </span>
</template>
