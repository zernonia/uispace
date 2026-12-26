<script setup lang="ts">
// Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
// An old station departures board: every letter falls through the ones before it until it finds its own.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSplitFlap } from '@uispace/core/split-flap'

const props = defineProps<{ lines: string[]; columns?: number; speed?: number; label?: string }>()
const emit = defineEmits<{ settle: [event: object] }>()

const controller = createSplitFlap({
  lines: props.lines,
  columns: props.columns,
  speed: props.speed,
  label: props.label,
  onSettle: (event) => emit('settle', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.columns, (value) => controller.setColumns(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'split-flap', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="split-flap" role="group" data-us="" ref="root" :aria-label="state.label" :style="{ '--cols': state.columns }">
    <p data-slot="sr-only" aria-live="polite">{{ state.text }}</p>
    <div v-for="r in state.rows" :key="r.id" data-slot="split-flap-row" aria-hidden="true">
      <span v-for="c in r.cells" :key="c.id" data-slot="split-flap-cell" :data-cell="c.id">
        <i data-half="top"></i>
        <i data-half="bottom"></i>
        <i data-half="top" data-leaf="fall"></i>
        <i data-half="bottom" data-leaf="land"></i>
      </span>
    </div>
  </div>
</template>
