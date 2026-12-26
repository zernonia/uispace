<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEditable } from '@uispace/core/editable'

const props = defineProps<{ value: string; placeholder?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string }] }>()

const controller = createEditable({
  value: props.value,
  placeholder: props.placeholder,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'editable', controller: controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="editable" data-us="" ref="root" :data-editing="state.editing ? '' : undefined">
    <template v-if="state.editing">
      <input data-slot="editable-input" :aria-label="state.placeholder" />
    </template>
    <template v-else>
      <button type="button" data-slot="editable-preview" :data-placeholder="state.value ? undefined : ''" @click="controller.edit()">
        {{ state.value || state.placeholder }}
        <span data-slot="editable-icon" aria-hidden="true"></span>
      </button>
    </template>
  </div>
</template>
