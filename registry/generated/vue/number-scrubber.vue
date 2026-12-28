<script setup lang="ts">
// Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
// A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNumberScrubber } from '@uispace/core/number-scrubber'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value?: number; min?: number; max?: number; step?: number; label?: string; unit?: string; ruler?: boolean; disabled?: boolean }>(), { ruler: undefined, disabled: undefined })
const emit = defineEmits<{ valueChange: [event: { value: number }]; commit: [event: { value: number }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createNumberScrubber({
  value: props.value,
  min: props.min,
  max: props.max,
  step: props.step,
  label: props.label,
  unit: props.unit,
  ruler: props.ruler,
  disabled: props.disabled,
  onValueChange: (event) => emit('valueChange', event),
  onCommit: (event) => emit('commit', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.min, (value) => controller.setMin(value))
watch(() => props.max, (value) => controller.setMax(value))
watch(() => props.step, (value) => controller.setStep(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.unit, (value) => controller.setUnit(value))
watch(() => props.ruler, (value) => controller.setRuler(value))
watch(() => props.disabled, (value) => controller.setDisabled(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'number-scrubber', controller: controller, agent: {'actions':{'set':'Set the number.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="number-scrubber" data-us="" ref="root" :data-disabled="state.disabled ? '' : undefined" :data-ruler="state.ruler ? '' : undefined">
    <slot>

    </slot>
    <div v-if="state.ruler" data-slot="number-scrubber-ruler" aria-hidden="true">
      <i data-slot="number-scrubber-marks"></i>
      <i data-slot="number-scrubber-needle"></i>
    </div>
    <label data-slot="number-scrubber-field">
      <span data-slot="number-scrubber-label">{{ state.label }}</span>
      <input data-slot="number-scrubber-input" type="text" inputmode="decimal" autocomplete="off" role="spinbutton" :aria-valuenow="state.value" :aria-valuemin="state.min" :aria-valuemax="state.max" :aria-valuetext="state.said" :disabled="state.disabled" />
    </label>
  </div>
</template>
