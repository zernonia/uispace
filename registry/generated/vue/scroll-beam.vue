<script setup lang="ts">
// Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// A line of light that draws itself down the page as you read, lighting each stop as it passes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'

const props = defineProps<{ stops: BeamStop[]; at?: number; label?: string }>()
const emit = defineEmits<{ reach: [event: { id: string; index: number }] }>()

const controller = createScrollBeam({
  stops: props.stops,
  at: props.at,
  label: props.label,
  onReach: (event) => emit('reach', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.stops, (value) => controller.setStops(value))
watch(() => props.at, (value) => controller.setAt(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'scroll-beam', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="scroll-beam" data-us="" ref="root">
    <svg data-slot="scroll-beam-line" aria-hidden="true" width="40" :height="state.height">
      <path data-slot="scroll-beam-track" :d="state.d"></path>
      <path data-slot="scroll-beam-light" :d="state.d"></path>
      <g data-slot="scroll-beam-head"><circle r="9"></circle><circle r="4"></circle></g>
    </svg>
    <ol data-slot="scroll-beam-stops" :aria-label="state.label">
      <li v-for="x in state.stops" :key="x.id" data-slot="scroll-beam-stop" :data-on="x.on ? '' : undefined">
        <span data-slot="scroll-beam-dot" aria-hidden="true"></span>
        <div>
          <small v-if="x.label">{{ x.label }}</small>
          <h3>{{ x.title }}</h3>
          <p v-if="x.text">{{ x.text }}</p>
          <img v-if="x.image" alt="" decoding="async" :src="x.image" />
        </div>
      </li>
    </ol>
  </div>
</template>
