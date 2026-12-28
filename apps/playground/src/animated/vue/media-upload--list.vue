<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { listingPhotos, pretendSend, paperFiles, shakySend } from '../items'

const log = useLog()

</script>

<template>
  <MediaUpload :files="paperFiles" :send="shakySend" :max-mb="20" :shrink-to="2400" :prompt="'Add the papers'" :layout="'list'" :manual="true" :hint="'Photos, scans or PDFs'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
