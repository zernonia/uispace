<script setup lang="ts">
// Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPhoneInput } from '@uispace/core/phone-input'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/vue/popover'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value?: string; country?: string; preferred?: string[]; label?: string; disabled?: boolean }>(), { disabled: undefined })
const emit = defineEmits<{ valueChange: [event: { value: string; country: string; valid: boolean }] }>()

const controller = createPhoneInput({
  value: props.value,
  country: props.country,
  preferred: props.preferred,
  label: props.label,
  disabled: props.disabled,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.country, (value) => controller.setCountry(value))
watch(() => props.preferred, (value) => controller.setPreferred(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.disabled, (value) => controller.setDisabled(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'phone-input', controller: controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="phone-input" role="group" data-us="" ref="root" :aria-label="state.label" :data-valid="state.valid ? '' : undefined" :data-disabled="state.disabled ? '' : undefined">
    <Popover :open="state.open" @open-change="($value: any) => controller.setOpen($value)">
      <PopoverTrigger data-part="phone-input-country" :aria-label="state.countryLabel" :disabled="state.disabled">
        <span data-slot="phone-input-flag" aria-hidden="true">{{ state.flag }}</span>
        <span data-slot="phone-input-dial" aria-hidden="true">{{ state.dial }}</span>
        <i data-slot="phone-input-arrow" aria-hidden="true"></i>
      </PopoverTrigger>
      <PopoverContent data-part="phone-input-picker" aria-label="Country" data-us="" side="bottom" align="start">
        <input data-slot="phone-input-search" type="search" placeholder="Search a country or code" autocomplete="off" role="combobox" aria-label="Search a country or code" aria-expanded="true" aria-controls="phone-input-countries" aria-autocomplete="list" :aria-activedescendant="state.activeId" />
        <div data-slot="phone-input-list" id="phone-input-countries" role="listbox" aria-label="Countries">
          <div v-for="c in state.options" :key="c.id" data-slot="phone-input-option" role="option" :id="c.dom" :aria-selected="c.on ? 'true' : 'false'" :data-active="c.active ? '' : undefined" @click="controller.pick(c.id)">
            <span aria-hidden="true">{{ c.flag }}</span>
            <b>{{ c.name }}</b>
            <small>{{ c.dial }}</small>
          </div>
        </div>
        <p v-if="state.none" data-slot="phone-input-empty">No country matches.</p>
      </PopoverContent>
    </Popover>
    <input data-slot="phone-input-field" type="tel" autocomplete="tel-national" :placeholder="state.hint" :aria-label="state.label" :disabled="state.disabled" />
    <span data-slot="phone-input-done" aria-hidden="true"></span>
  </div>
</template>
