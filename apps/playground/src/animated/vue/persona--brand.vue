<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Persona from '@registry/vue/persona.vue'
import { useLog } from '../../components/vue/log'
import { nextPersona, personaPals } from '../items'

const log = useLog()
const who = ref('Ava Lim')
const act = ref('')
const mode = ref('idle')
</script>

<template>
  <div class="demo-scene scene-persona">
    <div data-slot="stack">
      <Persona :name="who" :size="208" :variant="personaPals" :brand="'#5550dc'" :frame="'scallop'" :finish="'glossy'" @move-end="(e) => { act = ''; log(`That was a ${e.move}`) }" />
      <div data-slot="controls"><button type="button" @click="who = nextPersona(who)">Someone else</button></div>
    </div>
  </div>
</template>
