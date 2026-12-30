<script setup lang="ts">
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

const props = defineProps<{ accept?: string; maxMb?: number; hint?: string; send?: SendFile }>()
const emit = defineEmits<{ add: [event: { file: File }]; upload: [event: { name: string; file: File; result: unknown }] }>()

const controller = createFileUpload({
  accept: props.accept,
  maxMb: props.maxMb,
  hint: props.hint,
  send: props.send,
  onAdd: (event) => emit('add', event),
  onUpload: (event) => emit('upload', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.accept, (value) => controller.setAccept(value))
watch(() => props.maxMb, (value) => controller.setMaxMb(value))
watch(() => props.hint, (value) => controller.setHint(value))
watch(() => props.send, (value) => controller.setSend(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="file-upload" data-us="" ref="root">
    <div data-slot="file-upload-zone" :data-over="state.over ? '' : undefined">
      <span data-slot="file-upload-icon" aria-hidden="true"></span>
      <p data-slot="file-upload-prompt">
        <b>Drop files here</b>
        <span>or</span>
        <button type="button" data-slot="file-upload-browse" @click="controller.browse()">browse</button>
      </p>
      <small>{{ state.hint }}</small>
      <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" :accept="state.accept" />
    </div>
    <ul v-if="state.any" data-slot="file-upload-list" aria-live="polite">
      <li v-for="f in state.files" :key="f.id" data-slot="file-upload-file" :data-status="f.status" :style="{ '--pct': f.pct, '--i': f.i }">
        <span data-slot="file-upload-glyph" aria-hidden="true"></span>
        <span data-slot="file-upload-name">
          <b>{{ f.name }}</b>
          <small>{{ f.size }} · {{ f.note }}</small>
        </span>
        <span data-slot="file-upload-bar" aria-hidden="true"></span>
        <button type="button" data-slot="file-upload-remove" aria-label="Remove" @click="controller.remove(f.id)">×</button>
      </li>
    </ul>
  </div>
</template>
