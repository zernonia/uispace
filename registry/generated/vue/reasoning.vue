<script setup lang="ts">
// Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createReasoning } from '@uispace/core/reasoning'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ text: string; streaming?: boolean; duration?: number }>(), { streaming: undefined })

const controller = createReasoning({
  text: props.text,
  streaming: props.streaming,
  duration: props.duration,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.text, (value) => controller.setText(value))
watch(() => props.streaming, (value) => controller.setStreaming(value))
watch(() => props.duration, (value) => controller.setDuration(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'reasoning', controller: controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="reasoning" data-us="" ref="root" :data-open="state.open ? '' : undefined" :data-streaming="state.streaming ? '' : undefined">
    <button type="button" data-slot="reasoning-trigger" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()">
      <span data-slot="reasoning-icon" aria-hidden="true"></span>
      <span data-slot="reasoning-label">{{ state.label }}</span>
      <span data-slot="reasoning-caret" aria-hidden="true"></span>
    </button>
    <div data-slot="reasoning-panel">
      <div data-slot="reasoning-content"><p>{{ state.text }}</p></div>
    </div>
  </div>
</template>
