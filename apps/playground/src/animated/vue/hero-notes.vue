<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroNotes from '@registry/vue/hero-notes.vue'
import { useLog } from '../../components/vue/log'
import { fieldNotes, fieldFindings } from '../items'

const log = useLog()

</script>

<template>
  <HeroNotes :heading="'We go and ask'" :subheading="'Then we turn four hundred notes into the three things you should build.'" :primary="'Start a project'" :secondary="'How we work'" :notes="fieldNotes" :findings="fieldFindings" @action="(e) => log(`Clicked ${e.action}`)" />
</template>
