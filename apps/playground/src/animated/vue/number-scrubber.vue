<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import NumberScrubber from '@registry/vue/number-scrubber.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const turn = ref(-6)
</script>

<template>
  <NumberScrubber :value="turn" :min="-45" :max="45" :label="'Straighten'" :unit="'°'" :ruler="true" @commit="(e) => log(`${e.value}°`)"><div class="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div></NumberScrubber>
</template>
