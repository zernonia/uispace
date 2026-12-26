<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import DynamicIsland from '@registry/vue/dynamic-island.vue'
import { useLog } from '../../components/vue/log'
import { islandCall, islandTimer, islandSong } from '../items'

const log = useLog()
const now = ref(islandSong)
</script>

<template>
  <div class="demo-scene scene-island">
    <div data-slot="stack">
      <DynamicIsland :activity="now" @action="(e) => { now = null; log(`${e.activity}: ${e.id}`) }" @expanded-change="(e) => log(`${e.expanded ? 'Opened' : 'Folded'}`)" />
      <div data-slot="controls"><button type="button" @click="now = islandCall">Call</button><button type="button" @click="now = islandTimer">Timer</button><button type="button" @click="now = islandSong">Song</button><button type="button" @click="now = null">Clear</button></div>
    </div>
  </div>
</template>
