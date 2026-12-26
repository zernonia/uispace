<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Barcode from '@registry/vue/barcode.vue'

const code = ref('STAFF 2071')
</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>
    <Barcode :value="code" :format="'code39'" />
  </div>
</template>
