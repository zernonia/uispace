<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import StreamingMessage from '@registry/vue/streaming-message.vue'
import { useLog } from '../../components/vue/log'
import { streamAnswers } from '../items'

const log = useLog()
const at = ref(0)
</script>

<template>
  <div class="demo-scene scene-chatlog">
    <p class="scene-ask">Which spring should I use for a drawer?</p>
    <StreamingMessage :answers="streamAnswers" :index="at" :write-in="false" @retry="(e) => { at = at === 1 ? 0 : 1; log(`Trying again`) }" @rate="(e) => log(`${e.value ? 'Rated ' + e.value : 'Rating removed'}`)" @answer-change="(e) => { at = e.index; log(`Answer ${e.index + 1}`) }" />
  </div>
</template>
