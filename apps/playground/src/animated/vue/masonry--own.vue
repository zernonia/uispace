<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Masonry from '@registry/vue/masonry.vue'
import { tripWall, shuffled, wallOf, guestbook, bookOrder } from '../items'

const pack = ref('level')
</script>

<template>
  <div data-slot="stack">
    <Masonry :items="guestbook" :column-width="180" :max-columns="3" :gap="12" :label="'Guestbook'" :pack="pack"><template #item="{ item: item }"><blockquote class="wall-quote"><p>{{ item.text }}</p><cite>{{ item.meta }}</cite></blockquote></template></Masonry>
    <div data-slot="controls"><button type="button" @click="pack = bookOrder(pack)">Level or in order</button></div>
  </div>
</template>
