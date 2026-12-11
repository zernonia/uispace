<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroTypewriter from '@registry/vue/hero-typewriter.vue'
import { useLog } from '../../components/vue/log'
import { heroWords, logoNames } from '../items'

const log = useLog()

</script>

<template>
  <HeroTypewriter :subheading="'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'" :lead="'Interfaces that'" :words="heroWords" :logos="logoNames" @action="(e) => log(`Pressed ${e.action}`)" />
</template>
