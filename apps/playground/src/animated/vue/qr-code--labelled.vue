<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import QrCode from '@registry/vue/qr-code.vue'

const value = ref('https://uispace.dev')
</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>☕ Café Lua</b><small>Scan to see the menu</small></span>
    <div data-slot="stack">
      <QrCode :value="value" :label="'Scan to open the docs'" />
      <div data-slot="controls"><button type="button" @click="value = value.endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/'">Change link</button></div>
    </div>
  </div>
</template>
