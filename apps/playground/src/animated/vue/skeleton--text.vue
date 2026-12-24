<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Skeleton from '@registry/vue/skeleton.vue'

const loading = ref(true)
</script>

<template>
  <div class="demo-scene scene-steps">
    <div data-slot="stack">
      <Skeleton :loading="loading" :lines="2" :avatar="false"><div class="skeleton-demo"><span class="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div></Skeleton>
      <div data-slot="controls"><button type="button" @click="loading = !loading">Toggle loading</button></div>
    </div>
  </div>
</template>
