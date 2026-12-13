<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CtaDownload from '@registry/vue/cta-download.vue'
import { useLog } from '../../components/vue/log'
import { platforms } from '../items'

const log = useLog()

</script>

<template>
  <CtaDownload :heading="'Take uispace offline'" :subheading="'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'" :app="'uispace for desktop'" :version="'2.4'" :platforms="platforms" @download="(e) => log(`Downloading for ${e.platform}`)" />
</template>
