<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ShortcutsPanel from '@registry/vue/shortcuts-panel.vue'
import { useLog } from '../../components/vue/log'
import { shortcuts } from '../items'

const log = useLog()

</script>

<template>
  <ShortcutsPanel :heading="'Keyboard shortcuts'" :subheading="'Everything without the mouse.'" :groups="shortcuts" @platform-change="(e) => log(`Platform: ${e.platform}`)" />
</template>
