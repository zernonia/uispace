<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SitePreview from '@registry/vue/site-preview.vue'
import { useLog } from '../../components/vue/log'
import { previewPages } from '../items'

const log = useLog()

</script>

<template>
  <SitePreview :heading="'Your site, live'" :subheading="'Click a tab.'" :pages="previewPages" @open="(e) => log(`Opened ${e.id}`)" />
</template>
