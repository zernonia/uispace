<script setup lang="ts">
import { onMounted, ref, shallowRef } from 'vue'
import HeatmapMap from '@registry/vue/heatmap-map.vue'
import { loadQuakes, magnitude } from '../shared/quakes'

const points = shallowRef<Awaited<ReturnType<typeof loadQuakes>>>([])
const error = ref('')
onMounted(async () => {
  try {
    points.value = await loadQuakes()
  } catch (e) {
    error.value = (e as Error).message
  }
})
</script>

<template>
  <div class="quakes">
    <HeatmapMap :points="points" label="Earthquakes" :format="magnitude" />
    <p v-if="error" role="alert">{{ error }}</p>
  </div>
</template>
