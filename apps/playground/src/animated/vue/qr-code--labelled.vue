<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import QrCode from '@registry/vue/qr-code.vue'

const value = ref('https://uiverse.zernonia.workers.dev')
</script>

<template>
  <div data-slot="stack">
    <QrCode :value="value" :label="'Scan to open the docs'" />
    <div data-slot="controls"><button type="button" @click="value = value.endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/'">Change link</button></div>
  </div>
</template>
