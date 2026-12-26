<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PersonaGroup from '@registry/vue/persona-group.vue'
import { useLog } from '../../components/vue/log'
import { roomPeople, nextSpeaker, personaStyles } from '../items'

const log = useLog()
const talking = ref('ines')
</script>

<template>
  <div class="demo-scene scene-room">
    <span class="scene-who"><b>Kenji, thirteen ways</b><small>Point at one</small></span>
    <PersonaGroup :people="personaStyles" :label="'Styles'" @select="(e) => { talking = e.person.id; log(`${e.person.label}`) }" />
  </div>
</template>
