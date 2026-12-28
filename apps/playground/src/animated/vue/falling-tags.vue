<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import FallingTags from '@registry/vue/falling-tags.vue'
import { useLog } from '../../components/vue/log'
import { weekendTags, moreTags } from '../items'

const log = useLog()
const tags = ref(weekendTags)
</script>

<template>
  <div data-slot="stack">
    <FallingTags :items="tags" :label="'A good weekend'" @select="(e) => log(`${e.item.label}, noted`)" />
    <div data-slot="controls"><button type="button" @click="tags = moreTags(tags)">Add a few</button><button type="button" @click="tags = moreTags([])">Start again</button></div>
  </div>
</template>
