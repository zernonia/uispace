<script setup lang="ts">
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The editable as parts: holds the value and reports a saved change (`valueChange`). Put a Preview and an Input inside, and buttons if you want them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEditable } from '@uispace/core/editable'
import { provideEditableContext } from './editable-context'

const props = defineProps<{ value: string; placeholder?: string }>()
const emit = defineEmits<{ valueChange: [event: { value: string }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createEditable({
  value: props.value,
  placeholder: props.placeholder,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
provideEditableContext({ controller, state })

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
    <slot>

    </slot>
  </div>
</template>
