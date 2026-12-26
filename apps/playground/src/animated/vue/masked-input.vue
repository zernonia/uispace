<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MaskedInput from '@registry/vue/masked-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const typed = ref('4242 4242 42')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Card number</b>
    <MaskedInput :value="typed" :preset="'card'" :label="'Card number'" @value-change="(e) => { typed = e.value; log(`${e.raw.length} digits${e.complete ? ', complete' : ''}`) }" />
    <span class="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>
  </div>
</template>
