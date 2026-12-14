<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The area that opens the menu: right-click, long-press, Shift+F10 or the menu key. Its children are the area.
import { useContextMenuContext } from './context-menu-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useContextMenuContext('Target')
</script>

<template>
  <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">
    <slot>

    </slot>
  </div>
</template>
