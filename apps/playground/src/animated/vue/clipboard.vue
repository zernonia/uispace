<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Clipboard from '@registry/vue/clipboard.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <Clipboard :value="'pnpm add @uiverse/react'" @copied="(e) => log(`Copied “${e.value}”`)" />
</template>
