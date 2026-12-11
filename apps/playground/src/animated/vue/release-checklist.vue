<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ReleaseChecklist from '@registry/vue/release-checklist.vue'
import { useLog } from '../../components/vue/log'
import { releaseItems } from '../items'

const log = useLog()

</script>

<template>
  <ReleaseChecklist :heading="'Ready to ship?'" :subheading="'Every box, then the button.'" :version="'v1.0.0'" :items="releaseItems" @release="(e) => log(`Released ${e.version}`)" />
</template>
