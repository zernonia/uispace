<script setup lang="ts">
// Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCompareSlider } from '@uispace/core/compare-slider'

const props = defineProps<{ position?: number }>()
const emit = defineEmits<{ change: [event: { position: number }] }>()
defineSlots<{ before?(props: {  }): unknown; after?(props: {  }): unknown }>()

const controller = createCompareSlider({
  position: props.position,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.position, (value) => controller.setPosition(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'compare-slider', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="compare-slider" tabindex="0" role="slider" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100" data-us="" ref="root" :aria-valuenow="state.rounded" :aria-valuetext="state.label">
    <div data-slot="compare-slider-after">
      <slot name="after">

      </slot>
    </div>
    <div data-slot="compare-slider-before">
      <slot name="before">

      </slot>
    </div>
    <span data-slot="compare-slider-handle" aria-hidden="true"></span>
  </div>
</template>
