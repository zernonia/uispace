<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ContextMenu from '@registry/vue/context-menu.vue'
import { useLog } from '../../components/vue/log'
import { menuItems } from '../items'

const log = useLog()

</script>

<template>
  <ContextMenu :items="menuItems" @select="(e) => log(`Chose ${e.item.label}`)"><div class="context-demo">Right-click here</div></ContextMenu>
</template>
