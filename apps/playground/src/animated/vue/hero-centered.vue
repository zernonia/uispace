<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroCentered from '@registry/vue/hero-centered.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <HeroCentered :badge="'Page templates are here'" :title="'Motion that feels native, in every framework'" :subtitle="'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'" :primary="'Browse components'" :secondary="'Read the docs'" @action="(e) => log(`Clicked ${e.action}`)" />
</template>
