<script setup lang="ts">
// Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRatioSlider } from '@uispace/core/ratio-slider'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value?: number; leftLabel?: string; rightLabel?: string; step?: number; disabled?: boolean; sound?: boolean }>(), { disabled: undefined, sound: undefined })
const emit = defineEmits<{ change: [event: { value: number; left: number; right: number }] }>()

const controller = createRatioSlider({
  value: props.value,
  leftLabel: props.leftLabel,
  rightLabel: props.rightLabel,
  step: props.step,
  disabled: props.disabled,
  sound: props.sound,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.leftLabel, (value) => controller.setLeftLabel(value))
watch(() => props.rightLabel, (value) => controller.setRightLabel(value))
watch(() => props.step, (value) => controller.setStep(value))
watch(() => props.disabled, (value) => controller.setDisabled(value))
watch(() => props.sound, (value) => controller.setSound(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ratio-slider', controller: controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ratio-slider" data-us="" ref="root" :data-disabled="state.disabled ? '' : undefined" :data-compact-left="state.compactLeft ? '' : undefined" :data-compact-right="state.compactRight ? '' : undefined">
    <div data-slot="ratio-slider-bar">
      <div data-slot="ratio-slider-left">
        <span data-slot="ratio-slider-label">
          <b>{{ state.leftLabel }}</b>
          <small>{{ state.value }}%</small>
        </span>
      </div>
      <span data-slot="ratio-slider-handle" role="slider" aria-valuemin="0" aria-valuemax="100" :tabindex="state.disabled ? -1 : 0" :aria-disabled="state.disabled ? 'true' : undefined" :aria-label="state.label" :aria-valuenow="state.value" :aria-valuetext="state.valueText"></span>
      <div data-slot="ratio-slider-right">
        <span data-slot="ratio-slider-label">
          <b>{{ state.rightLabel }}</b>
          <small>{{ state.right }}%</small>
        </span>
      </div>
    </div>
  </div>
</template>
