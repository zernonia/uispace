<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Flipbook from '@registry/vue/flipbook.vue'
import { useLog } from '../../components/vue/log'
import { northMagazine } from '../items'

const log = useLog()

</script>

<template>
  <Flipbook :pages="northMagazine" :page="3" :label="'North, issue nine'" @page-change="(e) => log(`Page ${e.page + 1}`)" />
</template>
