<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import MaskedInput from '@registry/vue/masked-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const typed = ref('k7qp-2m')
</script>

<template>
  <div class="demo-scene scene-field">
    <b>Licence key</b>
    <MaskedInput :value="typed" :label="'Licence key'" :mask="'****-****-****'" @value-change="(e) => { typed = e.value; log(`${e.value}${e.complete ? ', complete' : ''}`) }" />
    <span class="scene-hint">Letters turn to capitals on their own.</span>
  </div>
</template>
