<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Terminal from '@registry/vue/terminal.vue'
import { terminalLines } from '../items'


</script>

<template>
  <Terminal :lines="terminalLines" :heading="'~/projects/app'" />
</template>
