<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { listingPhotos, pretendSend } from '../items'

const log = useLog()

</script>

<template>
  <MediaUpload :files="listingPhotos" :send="pretendSend" :accept="'image/*,video/*,.pdf'" :max-mb="20" :shrink-to="2400" :editable="true" :prompt="'Drop photos of the boat'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
