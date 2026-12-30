<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FileUpload from '@registry/vue/file-upload.vue'
import { useLog } from '../../components/vue/log'
import { pretendSend } from '../items'

const log = useLog()

</script>

<template>
  <FileUpload :accept="'image/*,.pdf'" :max-mb="5" :send="pretendSend" @upload="(e) => log(`Uploaded ${e.name}`)" />
</template>
