<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '@registry/vue/sheet.vue'
import { useLog } from '../../components/vue/log'
import { SNAPS, tracks, snapName } from '../items'

const log = useLog()
const snap = ref(0)
const onSnap = (e: { snap: number }) => { snap.value = e.snap; log(snapName(e.snap)) }
</script>

<template>
  <div class="sheet-demo">
    <div data-slot="controls">
      <button type="button" @click="snap = 1">Open</button>
      <button type="button" @click="snap = 2">Full</button>
    </div>
    <Sheet :snaps="SNAPS" :snap="snap" @snap-change="onSnap">
      <h3>Up next</h3>
      <ul class="sheet-rows"><li v-for="t in tracks" :key="t.id"><img :src="t.image" alt="" /><b>{{ t.title }}</b><small>{{ t.artist }}</small></li></ul>
    </Sheet>
  </div>
</template>
