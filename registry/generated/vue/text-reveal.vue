<script setup lang="ts">
// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTextReveal } from '@uispace/core/text-reveal'

const props = defineProps<{ text: string; by?: 'word' | 'letter' }>()

const controller = createTextReveal({
  text: props.text,
  by: props.by,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.text, (value) => controller.setText(value))
watch(() => props.by, (value) => controller.setBy(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'text-reveal', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="text-reveal" data-us="" ref="root">
    <span data-slot="sr-only">{{ state.text }}</span>
    <span v-for="part in state.parts" :key="part.key" data-slot="text-reveal-part" aria-hidden="true" :data-space="part.space ? '' : undefined" :style="{ '--i': part.index }">{{ part.text }}</span>
  </span>
</template>
