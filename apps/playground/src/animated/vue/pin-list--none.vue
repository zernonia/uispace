<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PinList from '@registry/vue/pin-list.vue'
import { useLog } from '../../components/vue/log'
import { pinItems, pinItemsUnpinned } from '../items'

const log = useLog()

</script>

<template>
  <PinList :items="pinItemsUnpinned" @pin-change="(e) => log(`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)" />
</template>
