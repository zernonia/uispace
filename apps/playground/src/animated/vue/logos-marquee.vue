<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import LogosMarquee from '@registry/vue/logos-marquee.vue'
import { logoNames } from '../items'


</script>

<template>
  <LogosMarquee :heading="'Trusted by teams shipping every day'" :logos="logoNames" />
</template>
