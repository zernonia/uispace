<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BrowserTabs from '@registry/vue/browser-tabs.vue'
import { useLog } from '../../components/vue/log'
import { browserTabs, browserTabsMany } from '../items'

const log = useLog()

</script>

<template>
  <BrowserTabs :tabs="browserTabsMany" @select="(e) => log(`Switched to ${e.id}`)" />
</template>
