<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RadialMenu from '@registry/vue/radial-menu.vue'
import { useLog } from '../../components/vue/log'
import { actions, actionsMore } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-canvas scene-photo scene-photo-dusk">
    <p class="scene-hint">Press + for quick actions</p>
    <RadialMenu :items="actionsMore" @select="(e) => log(`${e.item.label}`)" />
  </div>
</template>
