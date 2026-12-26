<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Orbit from '@registry/vue/orbit.vue'
import { useLog } from '../../components/vue/log'
import { orbitTeam, orbitTools } from '../items'

const log = useLog()

</script>

<template>
  <Orbit :items="orbitTools" :label="'Works with'" :rings="1" :seconds="18" @select="(e) => log(`Say hello to ${e.item.label}`)"><span class="orbit-hub"><b>6</b><small>apps linked</small></span></Orbit>
</template>
