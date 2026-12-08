<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ContextMenu from '@registry/vue/context-menu.vue'
import { useLog } from '../../components/vue/log'
import { menuItems } from '../items'

const log = useLog()

</script>

<template>
  <ContextMenu :items="menuItems" @select="(e) => log(`Chose ${e.item.label}`)"><div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div></ContextMenu>
</template>
