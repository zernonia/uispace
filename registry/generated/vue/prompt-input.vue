<script setup lang="ts">
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value?: string; placeholder?: string; loading?: boolean; models?: PromptModel[]; model?: string }>(), { loading: undefined })
const emit = defineEmits<{ send: [event: { text: string; model: string; files: string[] }]; stop: [event: { value: string }]; valueChange: [event: { value: string }]; modelChange: [event: { model: string }] }>()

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
    <ul v-if="state.files.length > 0" data-slot="prompt-input-files">
      <li v-for="file in state.files" :key="file.id" data-slot="prompt-input-chip">
        <span>{{ file.name }}</span>
        <button type="button" :aria-label="'Remove ' + file.name" @click="controller.detach(file.id)"></button>
      </li>
    </ul>
    <textarea data-slot="prompt-input-field" aria-label="Message" :placeholder="state.placeholder"></textarea>
    <div data-slot="prompt-input-bar">
      <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" @click="controller.browse()"></button>
      <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
      <select v-if="state.models.length > 0" data-slot="prompt-input-model" aria-label="Model">
        <option v-for="m in state.models" :key="m.id" :value="m.id">{{ m.label }}</option>
      </select>
      <button type="submit" data-slot="prompt-input-send" :aria-label="state.loading ? 'Stop' : 'Send'" :disabled="!state.loading && !state.canSend"></button>
    </div>
  </form>
</template>
