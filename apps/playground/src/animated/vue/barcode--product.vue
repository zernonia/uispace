<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Barcode from '@registry/vue/barcode.vue'

const code = ref('400638133393')
</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>
    <Barcode :value="code" :format="'ean13'" />
  </div>
</template>
