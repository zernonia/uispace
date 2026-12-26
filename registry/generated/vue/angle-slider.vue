<script setup lang="ts">
// Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAngleSlider } from '@uispace/core/angle-slider'

const props = defineProps<{ value?: number; step?: number }>()
const emit = defineEmits<{ valueChange: [event: { value: number }] }>()

const controller = createAngleSlider({
  value: props.value,
  step: props.step,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.step, (value) => controller.setStep(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'angle-slider', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="angle-slider" data-us="" ref="root" :data-dragging="state.dragging ? '' : undefined" :style="{ '--angle': state.value + 'deg' }">
    <div data-slot="angle-slider-dial">
      <span data-slot="angle-slider-arc" aria-hidden="true"></span>
      <span data-slot="angle-slider-hand">
        <span role="slider" tabindex="0" data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" :aria-valuenow="state.value" :aria-valuetext="state.value + ' degrees'"></span>
      </span>
      <span data-slot="angle-slider-value">{{ state.value }}°</span>
    </div>
  </div>
</template>
