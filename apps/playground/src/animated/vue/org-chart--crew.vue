<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import OrgChart from '@registry/vue/org-chart.vue'
import { useLog } from '../../components/vue/log'
import { ferryCrew, yardTeam } from '../items'

const log = useLog()
const who = ref('noor')
</script>

<template>
  <div data-slot="stack">
    <OrgChart :people="yardTeam" :picked="who" :label="'The yard'" @pick="(e) => { who = e.person.id; log(`${e.person.name}, ${e.person.role}`) }" />
    <div data-slot="controls"><button type="button" @click="who = 'cook'">Find the cook</button><button type="button" @click="who = 'capt'">Find the captain</button></div>
  </div>
</template>
