<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RadialMenu from '@registry/vue/radial-menu.vue'
import { useLog } from '../../components/vue/log'
import { actions } from '../items'

const log = useLog()

</script>

<template>
  <RadialMenu :items="actions" @select="(e) => log(`${e.item.label}`)" />
</template>
