<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PhotoEditor from '@registry/vue/photo-editor.vue'
import { useLog } from '../../components/vue/log'
import { editorPhoto, savedPhoto } from '../items'

const log = useLog()

</script>

<template>
  <PhotoEditor :image="editorPhoto" :alt="'Sea stacks off a black beach'" :max-size="512" :done-label="'Set as my picture'" :tabs="['crop']" :round="true" :type="'image/webp'" @save="(e) => log(savedPhoto(e))" />
</template>
