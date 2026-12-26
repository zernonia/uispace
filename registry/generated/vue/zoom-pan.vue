<script setup lang="ts">
// Generated from registry/zoom-pan/zoom-pan.spec.mjs: edit the spec, then run `pnpm generate`.
// Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createZoomPan } from '@uispace/core/zoom-pan'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ minScale?: number; maxScale?: number; initialScale?: number; step?: number; controls?: boolean; free?: boolean }>(), { controls: undefined, free: undefined })
const emit = defineEmits<{ transform: [event: { x: number; y: number; scale: number }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createZoomPan({
  minScale: props.minScale,
  maxScale: props.maxScale,
  initialScale: props.initialScale,
  step: props.step,
  controls: props.controls,
  free: props.free,
  onTransform: (event) => emit('transform', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.minScale, (value) => controller.setMinScale(value))
watch(() => props.maxScale, (value) => controller.setMaxScale(value))
watch(() => props.initialScale, (value) => controller.setInitialScale(value))
watch(() => props.step, (value) => controller.setStep(value))
watch(() => props.controls, (value) => controller.setControls(value))
watch(() => props.free, (value) => controller.setFree(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'zoom-pan', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','reset':'Go back to the starting scale, centred.','zoomTo':'Zoom to a scale, like 2 for twice the size.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="zoom-pan" tabindex="0" role="group" aria-roledescription="zoomable view" aria-label="Drag to pan, wheel or pinch to zoom" data-us="" ref="root" :data-dragging="state.dragging ? '' : undefined">
    <div data-slot="zoom-pan-content" :style="{ '--x': state.x, '--y': state.y, '--scale': state.scale }">
      <slot>

      </slot>
    </div>
    <div v-if="state.controls" data-slot="zoom-pan-controls" role="toolbar" aria-label="Zoom">
      <button type="button" data-slot="zoom-pan-button" aria-label="Zoom out" title="Zoom out" :disabled="!state.canZoomOut" @click="controller.zoomOut()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
      </button>
      <output data-slot="zoom-pan-percent" aria-live="polite">{{ state.percent }}</output>
      <button type="button" data-slot="zoom-pan-button" aria-label="Zoom in" title="Zoom in" :disabled="!state.canZoomIn" @click="controller.zoomIn()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="zoom-pan-button" aria-label="Reset" title="Reset" :disabled="!state.zoomed" @click="controller.reset()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
          <path d="M21 3v5h-5"></path>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
          <path d="M3 21v-5h5"></path>
        </svg>
      </button>
    </div>
  </div>
</template>
