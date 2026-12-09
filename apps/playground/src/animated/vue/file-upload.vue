<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FileUpload from '@registry/vue/file-upload.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <FileUpload :accept="'image/*,.pdf'" :max-mb="5" @upload="(e) => log(`Uploaded ${e.name}`)" />
</template>
