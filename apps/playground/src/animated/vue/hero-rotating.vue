<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroRotating from '@registry/vue/hero-rotating.vue'
import { useLog } from '../../components/vue/log'
import { heroWords } from '../items'

const log = useLog()

</script>

<template>
  <HeroRotating :title="'Build interfaces that'" :words="heroWords" :subtitle="'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'" :secondary="'Read the docs'" @action="(e) => log(`Clicked ${e.action}`)" />
</template>
