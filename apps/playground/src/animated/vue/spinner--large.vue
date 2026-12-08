<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Spinner from '@registry/vue/spinner.vue'

const size = ref('lg')
</script>

<template>
  <Spinner :size="size" />
</template>
