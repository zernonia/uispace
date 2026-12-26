<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PersonaGroup from '@registry/vue/persona-group.vue'
import { useLog } from '../../components/vue/log'
import { roomPeople, nextSpeaker, personaAgents } from '../items'

const log = useLog()
const talking = ref('ines')
</script>

<template>
  <div class="demo-scene scene-room">
    <span class="scene-who"><b>Launch report</b><small>4 agents · 2 working</small></span>
    <PersonaGroup :people="personaAgents" :label="'Agents'" @select="(e) => { talking = e.person.id; log(`${e.person.name} opened`) }" />
  </div>
</template>
