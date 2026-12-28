<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import VirtualList from '@registry/vue/virtual-list.vue'
import { harbourLog, deckChat, oneMore } from '../items'

const said = ref(deckChat)
</script>

<template>
  <div data-slot="stack">
    <VirtualList :items="said" :label="'Deck radio'" :follow="true" />
    <div data-slot="controls"><button type="button" @click="said = oneMore(said)">New message</button></div>
  </div>
</template>
