<script setup lang="ts">
// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTypewriter } from '@uispace/core/typewriter'

const props = defineProps<{ words: string[] }>()

const controller = createTypewriter({
  words: props.words,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.words, (value) => controller.setWords(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'typewriter', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="typewriter" data-us="" ref="root" :data-typing="state.typing ? '' : undefined">
    <span data-slot="typewriter-text">{{ state.text }}</span>
    <span data-slot="typewriter-caret" aria-hidden="true"></span>
  </span>
</template>
