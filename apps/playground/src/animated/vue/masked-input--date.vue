<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MaskedInput from '@registry/vue/masked-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const typed = ref('')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Date of birth</b>
    <MaskedInput :value="typed" :preset="'date'" :label="'Date of birth'" @value-change="(e) => { typed = e.value; log(`${e.value}`) }" />
    <span class="scene-hint">Day first.</span>
  </div>
</template>
