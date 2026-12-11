<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DevPlayground from '@registry/vue/dev-playground.vue'
import { useLog } from '../../components/vue/log'
import { codeSample, terminalLines } from '../items'

const log = useLog()

</script>

<template>
  <DevPlayground :heading="'Try it'" :subheading="'Edit nothing, press Run, watch it build.'" :code="codeSample" :filename="'Trips.tsx'" :output="terminalLines" @run="(e) => log(`Run ${e.runs}`)" />
</template>
