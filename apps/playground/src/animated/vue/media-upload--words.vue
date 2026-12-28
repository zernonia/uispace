<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

const log = useLog()
const look = ref('cards')
</script>

<template>
  <MediaUpload :files="wallPhotos.slice(0, 3)" :send="pretendSend" :layout="'grid'" :sources="cameraOnly" :accept="'image/*'" :max-mb="50" :editable="true" :words="uploadInMalay" :locale="'ms-MY'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
