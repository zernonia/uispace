<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
import { useContextMenuContext } from './context-menu-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { state } = useContextMenuContext('Content')
</script>

<template>
  <div v-if="state.open" role="menu" tabindex="-1" data-slot="context-menu-content" :style="{ '--menu-x': state.x + 'px', '--menu-y': state.y + 'px' }">
    <slot>

    </slot>
  </div>
</template>
