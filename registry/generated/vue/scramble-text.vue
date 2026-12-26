<script setup lang="ts">
// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScrambleText } from '@uispace/core/scramble-text'

const props = defineProps<{ text: string }>()

const controller = createScrambleText({
  text: props.text,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.text, (value) => controller.setText(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'scramble-text', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="scramble-text" data-us="" ref="root">
    <span data-slot="sr-only">{{ state.text }}</span>
    <span v-for="char in state.chars" :key="char.key" data-slot="scramble-text-char" aria-hidden="true" :data-settled="char.settled ? '' : undefined">{{ char.char }}</span>
  </span>
</template>
