<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoEditor from '@registry/vue/photo-editor.vue'
import { useLog } from '../../components/vue/log'
import { editorPhoto, savedPhoto, lakePhoto, lakeEdits } from '../items'

const log = useLog()

</script>

<template>
  <PhotoEditor :image="lakePhoto" :alt="'A desk by the window'" :max-size="2400" :done-label="'Done'" :edits="lakeEdits" :tab="'draw'" @save="(e) => log(savedPhoto(e))" />
</template>
