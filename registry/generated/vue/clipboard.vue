<script setup lang="ts">
// Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A value (a command, a key, a link) with a copy button whose icon morphs into a check.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createClipboard } from '@uispace/core/clipboard'

const props = defineProps<{ value: string }>()
const emit = defineEmits<{ copied: [event: { value: string }] }>()

const controller = createClipboard({
  value: props.value,
  onCopy: (event) => emit('copied', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'clipboard', controller: controller, agent: {'actions':{'copy':'Copy the value to the clipboard.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="clipboard" data-us="" ref="root" :data-copied="state.copied ? '' : undefined">
    <code data-slot="clipboard-value">{{ state.value }}</code>
    <button type="button" data-slot="clipboard-button" :aria-label="state.label" @click="controller.copy()"><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
    <span data-slot="clipboard-status" aria-live="polite">{{ state.copied ? 'Copied' : '' }}</span>
  </div>
</template>
