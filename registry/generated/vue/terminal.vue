<script setup lang="ts">
// Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A terminal window that types out commands and prints their output line by line, with a blinking cursor.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTerminal, type TerminalLine } from '@uispace/core/terminal'

const props = defineProps<{ lines: TerminalLine[]; heading?: string }>()

const controller = createTerminal({
  lines: props.lines,
  heading: props.heading,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.heading, (value) => controller.setHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'terminal', controller: controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="terminal" data-us="" ref="root" :data-done="state.done ? '' : undefined">
    <div data-slot="terminal-bar">
      <span data-slot="terminal-dots" aria-hidden="true"></span>
      <span data-slot="terminal-title">{{ state.title }}</span>
      <button type="button" data-slot="terminal-replay" aria-label="Replay" @click="controller.replay()">↻</button>
    </div>
    <div data-slot="terminal-body" role="log" aria-live="polite">
      <div v-for="row in state.rows" :key="row.id" data-slot="terminal-line" :data-kind="row.kind" :data-typing="row.typing ? '' : undefined">{{ row.text }}</div>
      <div v-if="state.done" data-slot="terminal-line" data-kind="command" data-typing=""></div>
    </div>
  </div>
</template>
