<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import NumberScrubber from '@registry/vue/number-scrubber.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const turn = ref(18)
</script>

<template>
  <NumberScrubber :value="turn" :min="0" :max="42" :label="'Corners'" :unit="'px'" @commit="(e) => log(`${e.value}px`)"><div class="glow-box"><i></i></div></NumberScrubber>
</template>
