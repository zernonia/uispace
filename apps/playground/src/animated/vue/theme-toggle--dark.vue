<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ThemeToggle from '@registry/vue/theme-toggle.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <ThemeToggle :dark="true" @change="(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)" />
</template>
