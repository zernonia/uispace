<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MaskedInput from '@registry/vue/masked-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const typed = ref('1250')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Monthly budget</b>
    <MaskedInput :value="typed" :preset="'money'" :label="'Monthly budget'" :currency="'EUR'" :locale="'de-DE'" @value-change="(e) => { typed = e.value; log(`${e.raw || 'Empty'}`) }" />
    <span class="scene-hint">Euros, written the German way.</span>
  </div>
</template>
