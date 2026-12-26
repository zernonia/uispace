<script setup lang="ts">
// Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMaskedInput, type MaskPreset } from '@uispace/core/masked-input'

const props = defineProps<{ value?: string; mask?: string; preset?: MaskPreset; currency?: string; locale?: string; placeholder?: string; label?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string; raw: string; complete: boolean }] }>()

const controller = createMaskedInput({
  value: props.value,
  mask: props.mask,
  preset: props.preset,
  currency: props.currency,
  locale: props.locale,
  placeholder: props.placeholder,
  label: props.label,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.mask, (value) => controller.setMask(value))
watch(() => props.preset, (value) => controller.setPreset(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.locale, (value) => controller.setLocale(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'masked-input', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="masked-input" data-us="" ref="root" :data-complete="state.complete ? '' : undefined">
    <span v-if="state.before" data-slot="masked-input-unit" aria-hidden="true">{{ state.before }}</span>
    <div data-slot="masked-input-box">
      <span data-slot="masked-input-ghost" aria-hidden="true"><i>{{ state.value }}</i>{{ state.rest }}</span>
      <input data-slot="masked-input-field" type="text" :inputmode="state.mode" :autocomplete="state.auto" :placeholder="state.hint" :aria-label="state.label" />
    </div>
    <span v-if="state.after" data-slot="masked-input-unit" aria-hidden="true">{{ state.after }}</span>
    <span data-slot="masked-input-done" aria-hidden="true"></span>
  </div>
</template>
