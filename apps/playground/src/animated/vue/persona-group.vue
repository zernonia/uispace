<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import PersonaGroup from '@registry/vue/persona-group.vue'
import { useLog } from '../../components/vue/log'
import { roomPeople, nextSpeaker } from '../items'

const log = useLog()
const talking = ref('ines')
</script>

<template>
  <div class="demo-scene scene-room">
    <span class="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>
    <div data-slot="stack">
      <PersonaGroup :people="roomPeople" :speaking="talking" :label="'On the call'" @select="(e) => { talking = e.person.id; log(`${e.person.name} has the floor`) }" />
      <div data-slot="controls"><button type="button" @click="talking = nextSpeaker(talking)">Next speaker</button><button type="button" @click="talking = ''">Quiet</button></div>
    </div>
  </div>
</template>
