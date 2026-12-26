<script setup lang="ts">
// Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'

const props = defineProps<{ from: BeamNode[]; to: BeamNode[]; hub?: string }>()

const controller = createAnimatedBeam({
  from: props.from,
  to: props.to,
  hub: props.hub,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.hub, (value) => controller.setHub(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'animated-beam', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="animated-beam" data-us="" ref="root">
    <svg data-slot="animated-beam-paths" aria-hidden="true" :viewBox="'0 0 ' + state.width + ' ' + state.height">
      <g v-for="p in state.paths" :key="p.id">
        <path data-slot="animated-beam-path" :d="p.d"></path>
        <path data-slot="animated-beam-pulse" pathLength="100" :d="p.d" :style="{ '--delay': p.delay }"></path>
      </g>
    </svg>
    <ul data-slot="animated-beam-column" data-side="from">
      <li v-for="n in state.from" :key="n.id" data-slot="animated-beam-node" data-side="from" :data-id="n.id">
        <span data-slot="animated-beam-icon" aria-hidden="true">{{ n.icon ?? n.label[0] }}</span>
        <span>{{ n.label }}</span>
      </li>
    </ul>
    <div data-slot="animated-beam-hub">{{ state.hub }}</div>
    <ul data-slot="animated-beam-column" data-side="to">
      <li v-for="n in state.to" :key="n.id" data-slot="animated-beam-node" data-side="to" :data-id="n.id">
        <span data-slot="animated-beam-icon" aria-hidden="true">{{ n.icon ?? n.label[0] }}</span>
        <span>{{ n.label }}</span>
      </li>
    </ul>
  </div>
</template>
