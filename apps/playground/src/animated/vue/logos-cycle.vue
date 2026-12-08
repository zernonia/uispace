<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import LogosCycle from '@registry/vue/logos-cycle.vue'
import { logoNames } from '../items'


</script>

<template>
  <LogosCycle :heading="'Trusted by teams at'" :logos="logoNames" />
</template>
