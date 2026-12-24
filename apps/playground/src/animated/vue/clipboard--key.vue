<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Clipboard from '@registry/vue/clipboard.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-field">
    <small class="scene-eyebrow">API key</small><b>Your secret key</b>
    <Clipboard :value="'sk_live_7Q2K91XPv3'" @copied="(e) => log('Key copied')" />
    <p class="scene-hint">Keep it on the server.</p>
  </div>
</template>
