<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ImageAnnotator from '@registry/vue/image-annotator.vue'
import { useLog } from '../../components/vue/log'
import { deskPhoto, deskPins, annotatorMe } from '../items'

const log = useLog()

</script>

<template>
  <ImageAnnotator :src="deskPhoto" :pins="deskPins" :me="annotatorMe" :alt="'A desk by the window, before the shoot'" :readonly="true" @change="(e) => log(`${e.action}: ${e.pin.notes.at(-1)?.text ?? ''}`)" />
</template>
