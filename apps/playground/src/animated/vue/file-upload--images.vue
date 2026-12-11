<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FileUpload from '@registry/vue/file-upload.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <FileUpload :accept="'image/*'" :max-mb="2" :hint="'PNG or JPG, up to 2 MB'" @upload="(e) => log(`Uploaded ${e.name}`)" />
</template>
