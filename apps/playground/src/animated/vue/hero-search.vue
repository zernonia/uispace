<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroSearch from '@registry/vue/hero-search.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <HeroSearch :heading="'Find the component you’re picturing'" :subheading="'Search 240 motion-first components, blocks and templates by what they do, not what they’re called.'" :examples="['a card that flips on hover', 'pricing with a yearly toggle', 'a sheet you can fling away', 'confetti on success']" :popular="['Pricing', 'Hero', 'Dashboard', 'Charts', 'Login']" @search="(e) => log(`Searched “${e.query}”`)" />
</template>
