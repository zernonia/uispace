<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GalleryCoverflow from '@registry/vue/gallery-coverflow.vue'
import { useLog } from '../../components/vue/log'
import { galleryItems } from '../items'

const log = useLog()

</script>

<template>
  <GalleryCoverflow :heading="'Field notes'" :subheading="'A year of photographs, one place at a time.'" :items="galleryItems" @change="(e) => log(`Showing ${e.id}`)" />
</template>
