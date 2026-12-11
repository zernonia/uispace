<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Skeleton from '@registry/vue/skeleton.vue'

const loading = ref(true)
</script>

<template>
  <div data-slot="stack">
    <Skeleton :loading="loading" :lines="5" :avatar="false"><div class="skeleton-demo"><span class="skeleton-demo-avatar">Z</span><div><b>zernonia</b><p>Shipped 20 more Pro scenes today.</p></div></div></Skeleton>
    <div data-slot="controls"><button type="button" @click="loading = !loading">Toggle loading</button></div>
  </div>
</template>
