<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Terminal from '@registry/vue/terminal.vue'
import { terminalLines, terminalError } from '../items'


</script>

<template>
  <Terminal :lines="terminalError" :heading="'~/projects/app'" />
</template>
