<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Persona from '@registry/vue/persona.vue'
import { useLog } from '../../components/vue/log'
import { nextPersona, personaOrb } from '../items'

const log = useLog()
const who = ref('Kenji Mori')
const act = ref('')
const mode = ref('thinking')
</script>

<template>
  <div class="demo-scene scene-persona">
    <div data-slot="stack">
      <Persona :name="who" :size="208" :status="mode" :variant="personaOrb" @move-end="(e) => { act = ''; log(`That was a ${e.move}`) }" />
      <div data-slot="controls"><button type="button" @click="who = nextPersona(who)">Someone else</button><button type="button" @click="mode = mode === 'thinking' ? 'idle' : 'thinking'">Think</button></div>
    </div>
  </div>
</template>
