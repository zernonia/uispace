<script setup lang="ts">
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The file upload as parts: holds the files and their uploads, and reports each one done (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFileUpload } from '@uispace/core/file-upload'
import { provideFileUploadContext } from './file-upload-context'

const props = defineProps<{ accept?: string; maxMb?: number; hint?: string }>()
const emit = defineEmits<{ upload: [event: { name: string }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createFileUpload({
  accept: props.accept,
  maxMb: props.maxMb,
  hint: props.hint,
  onUpload: (event) => emit('upload', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
provideFileUploadContext({ controller, state })

watch(() => props.accept, (value) => controller.setAccept(value))
watch(() => props.maxMb, (value) => controller.setMaxMb(value))
watch(() => props.hint, (value) => controller.setHint(value))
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
    <slot>

    </slot>
    <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" :accept="state.accept" />
  </div>
</template>
