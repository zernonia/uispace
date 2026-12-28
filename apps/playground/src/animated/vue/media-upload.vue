<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MediaUpload from '@registry/vue/media-upload.vue'
import { useLog } from '../../components/vue/log'
import { boatFiles, pretendSend, boatSources, boatImages } from '../items'

const log = useLog()
const look = ref('cards')
</script>

<template>
  <div data-slot="stack">
    <MediaUpload :files="boatFiles" :send="pretendSend" :layout="look" :sources="boatSources" :accept="'image/*,video/*,audio/*,.pdf,.txt'" :max-mb="50" :images="boatImages" :parallax="14" :editable="true" :renameable="true" :prompt="'Drop photos, films or sound'" @uploaded="(e) => log(`${e.file.name} is up`)" />
    <div data-slot="controls"><button type="button" @click="look = 'cards'">Cards</button><button type="button" @click="look = 'grid'">Grid</button><button type="button" @click="look = 'list'">List</button></div>
  </div>
</template>
