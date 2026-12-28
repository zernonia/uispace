<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FallingTags from '@registry/vue/falling-tags.vue'
import { useLog } from '../../components/vue/log'
import { weekendTags, moreTags, crewTags } from '../items'

const log = useLog()

</script>

<template>
  <FallingTags :items="crewTags" :label="'The crew'" :gravity="0.18" :bounce="0.62" @select="(e) => log(`${e.item.label}, noted`)" />
</template>
