<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DevReview from '@registry/vue/dev-review.vue'
import { useLog } from '../../components/vue/log'
import { diffBefore, diffAfter, commits } from '../items'

const log = useLog()

</script>

<template>
  <DevReview :heading="'Review: spring tuning'" :subheading="'Three commits from Maya, waiting on you.'" :original="diffBefore" :changed="diffAfter" :file="'core/src/physics.ts'" :commits="commits" @review="(e) => log(`Review: ${e.verdict}`)" />
</template>
