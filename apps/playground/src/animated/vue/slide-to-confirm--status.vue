<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import SlideToConfirm from '@registry/vue/slide-to-confirm.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const now = ref('idle')
</script>

<template>
  <div class="demo-scene scene-pay">
    <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
    <div data-slot="stack">
      <SlideToConfirm :label="'Slide to pay'" :done-label="'Paid'" :status="now" :failed-label="'Card declined'" @confirm="(e) => { now = 'pending'; log(`Paid €38.00`) }" />
      <div data-slot="controls"><button type="button" @click="now = 'done'">It went through</button><button type="button" @click="now = 'failed'">It failed</button><button type="button" @click="now = 'idle'">Again</button></div>
    </div>
  </div>
</template>
