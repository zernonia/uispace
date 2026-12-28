<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { listingPhotos, pretendSend } from '../items'

const log = useLog()

</script>

<template>
  <MediaUpload :send="pretendSend" :accept="'image/*'" :max-mb="20" :shrink-to="2400" :editable="true" :prompt="'Drop a cover photo'" :max-files="1" :min-side="400" :hint="'At least 400 pixels on the short side'" @uploaded="(e) => log(`${e.file.name} is up`)" />
</template>
