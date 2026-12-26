<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'
import { providePromptInputContext } from './prompt-input-context'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value?: string; placeholder?: string; loading?: boolean; models?: PromptModel[]; model?: string }>(), { loading: undefined })
const emit = defineEmits<{ send: [event: { text: string; model: string; files: string[] }]; stop: [event: { value: string }]; valueChange: [event: { value: string }]; modelChange: [event: { model: string }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createPromptInput({
  value: props.value,
  placeholder: props.placeholder,
  loading: props.loading,
  models: props.models,
  model: props.model,
  onSend: (event) => emit('send', event),
  onStop: (event) => emit('stop', event),
  onValueChange: (event) => emit('valueChange', event),
  onModelChange: (event) => emit('modelChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
providePromptInputContext({ controller, state })

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.loading, (value) => controller.setLoading(value))
watch(() => props.models, (value) => controller.setModels(value))
watch(() => props.model, (value) => controller.setModel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <form data-slot="prompt-input" data-us="" ref="root" :data-loading="state.loading ? '' : undefined">
    <slot>

    </slot>
    <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
  </form>
</template>
