<script setup lang="ts">
import SwipeDeck from '@registry/vue/swipe-deck.vue'
import { useLog } from '../../components/vue/log'
import { trips, describe } from '../items'

const log = useLog()
</script>

<template>
  <SwipeDeck :items="trips" @swipe="(e) => log(describe(e))" @undo="(e) => log(`Brought back ${e.item.title}`)">
    <template #empty>All caught up. Undo brings one back.</template>
  </SwipeDeck>
</template>
