<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PdfViewer from '@registry/vue/pdf-viewer.vue'
import { useLog } from '../../components/vue/log'
import { ferryGuide } from '../items'

const log = useLog()

</script>

<template>
  <PdfViewer :src="ferryGuide" :name="'Ferry guide'" :page="4" :thumbnails="false" :height="420" @page-change="(e) => log(`Page ${e.page} of ${e.pages}`)" />
</template>
