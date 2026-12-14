<script setup lang="ts">
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser. Its children are its label.
import { useFileUploadContext } from './file-upload-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller } = useFileUploadContext('Trigger')
</script>

<template>
  <button type="button" data-slot="file-upload-browse" @click="controller.browse()">
    <slot>
      Browse files
    </slot>
  </button>
</template>
