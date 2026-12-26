<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InlineCitation from '@registry/vue/inline-citation.vue'
import { useLog } from '../../components/vue/log'
import { citedText, citedSources } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-chatlog">
    <p class="scene-ask">Why do cats purr?</p>
    <InlineCitation :text="citedText" :sources="citedSources" @open="(e) => log(`Opening source ${e.index + 1}`)" />
  </div>
</template>
