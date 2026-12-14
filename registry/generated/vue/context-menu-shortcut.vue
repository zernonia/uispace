<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A key hint at the end of an item: ⌘C.
import { useContextMenuContext } from './context-menu-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useContextMenuContext('Shortcut')
</script>

<template>
  <kbd data-slot="context-menu-shortcut">
    <slot>

    </slot>
  </kbd>
</template>
