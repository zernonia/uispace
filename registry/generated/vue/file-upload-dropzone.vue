<script setup lang="ts">
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.
import { useFileUploadContext } from './file-upload-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useFileUploadContext('Dropzone')
</script>

<template>
  <div data-slot="file-upload-zone" :data-over="state.over ? '' : undefined">
    <slot>
      <span data-slot="file-upload-icon" aria-hidden="true"></span>
      <p data-slot="file-upload-prompt">
        <b>Drop files here</b>
        <span>or</span>
        <button type="button" data-slot="file-upload-browse" @click="controller.browse()">browse</button>
      </p>
      <small>{{ state.hint }}</small>
    </slot>
  </div>
</template>
