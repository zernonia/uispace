<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Clipboard from '@registry/vue/clipboard.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <Clipboard :value="'sk_live_7Q2K91XPv3'" @copied="(e) => log('Key copied')" />
</template>
