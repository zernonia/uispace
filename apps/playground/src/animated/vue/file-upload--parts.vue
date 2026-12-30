<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileUploadDropzone, FileUploadTrigger, FileUploadList, FileUploadRoot } from '@registry/vue/file-upload-parts'
import { useLog } from '../../components/vue/log'
import { pretendSend } from '../items'

const log = useLog()
</script>

<template>
  <FileUploadRoot :accept="'image/*,.pdf'" :max-mb="5" :send="pretendSend" @upload="(e) => log(`Uploaded ${e.name}`)">
    <FileUploadDropzone>
      <FileUploadTrigger>Choose files</FileUploadTrigger>
    </FileUploadDropzone>
    <FileUploadList />
  </FileUploadRoot>
</template>
