<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { boatFiles, pretendSend, boatSources, boatImages, squareImages } from '../items'

const log = useLog()
const look = ref('cards')
</script>

<template>
  <MediaUpload :send="pretendSend" :layout="'cards'" :accept="'image/*'" :images="squareImages" :editable="true" :prompt="'Drop a cover photo'" :columns="1" :max-files="1" :hint="'It is cut to a square and made small'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
