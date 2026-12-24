<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import NotificationBell from '@registry/vue/notification-bell.vue'
import { useLog } from '../../components/vue/log'
import { notices, pushNotice } from '../items'

const log = useLog()
const items = ref(notices)
</script>

<template>
  <div class="demo-scene scene-bar scene-bell">
    <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Trips</span><span>Inbox</span><span>Saved</span></nav>
    <div data-slot="stack">
      <NotificationBell :items="items" @open="(e) => log(`Opened ${e.id}`)" />
      <div data-slot="controls"><button type="button" @click="items = pushNotice(items)">Something new</button></div>
    </div>
  </div>
</template>
