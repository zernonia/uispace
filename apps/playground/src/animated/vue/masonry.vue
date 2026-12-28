<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Masonry from '@registry/vue/masonry.vue'
import { tripWall, shuffled, wallOf } from '../items'

const wall = ref(tripWall)
</script>

<template>
  <div data-slot="stack">
    <Masonry :items="wall" :column-width="150" :max-columns="4" :gap="14" :label="'Ten days, saved'" />
    <div data-slot="controls"><button type="button" @click="wall = shuffled(wall)">Shuffle</button><button type="button" @click="wall = wallOf('photos')">Photos</button><button type="button" @click="wall = wallOf('notes')">Notes</button><button type="button" @click="wall = tripWall">Everything</button></div>
  </div>
</template>
