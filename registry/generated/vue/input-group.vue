<script setup lang="ts">
// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInputGroup } from '@uispace/core/input-group'

const props = defineProps<{ value?: string; placeholder?: string; type?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string }] }>()
defineSlots<{ prefix?(props: {  }): unknown; suffix?(props: {  }): unknown }>()

const controller = createInputGroup({
  value: props.value,
  placeholder: props.placeholder,
  type: props.type,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.type, (value) => controller.setType(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'input-group', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <label data-slot="input-group" data-us="" ref="root">
    <span data-slot="input-group-addon" data-side="start">
      <slot name="prefix">

      </slot>
    </span>
    <input data-slot="input" :type="state.type" :placeholder="state.placeholder" />
    <span data-slot="input-group-addon" data-side="end">
      <slot name="suffix">

      </slot>
    </span>
  </label>
</template>
