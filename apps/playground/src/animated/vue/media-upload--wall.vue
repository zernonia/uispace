<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

const log = useLog()
const look = ref('cards')
</script>

<template>
  <MediaUpload :files="wallPhotos" :send="pretendSend" :layout="'grid'" :sources="cameraOnly" :accept="'image/*'" :editable="true" :prompt="'Drop your photos'" :media-height="'auto'" :columns="3" :limits="listingLimits" :hint="'At least 400 pixels a side'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
