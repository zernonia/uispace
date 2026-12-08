<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import AspectRatio from '@registry/vue/aspect-ratio.vue'

const ratio = ref(16 / 9)
</script>

<template>
  <div data-slot="stack">
    <AspectRatio :ratio="ratio"><div class="ratio-demo">16 : 9</div></AspectRatio>
    <div data-slot="controls"><button type="button" @click="ratio = 1">Square</button><button type="button" @click="ratio = 16 / 9">Wide</button></div>
  </div>
</template>
