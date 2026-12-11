<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import AspectRatio from '@registry/vue/aspect-ratio.vue'

const ratio = ref(3 / 4)
</script>

<template>
  <AspectRatio :ratio="ratio"><div class="ratio-demo"></div></AspectRatio>
</template>
