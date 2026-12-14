<script setup lang="ts">
// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The files, each with its progress, its status and a remove button.
import { useFileUploadContext } from './file-upload-context'

const { controller, state } = useFileUploadContext('List')
</script>

<template>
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
</template>
