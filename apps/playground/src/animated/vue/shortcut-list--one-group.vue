<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ShortcutList from '@registry/vue/shortcut-list.vue'
import { shortcuts } from '../items'


</script>

<template>
  <ShortcutList :groups="shortcuts.slice(1, 2)" :placeholder="'Find an editing shortcut…'" />
</template>
