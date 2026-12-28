<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

const log = useLog()
const look = ref('cards')
</script>

<template>
  <MediaUpload :files="paperFiles" :send="shakySend" :layout="'list'" :max-mb="50" :renameable="true" :prompt="'Add the papers'" :manual="true" :hint="'Photos, scans or PDFs'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
