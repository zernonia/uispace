<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Coverflow from '@registry/vue/coverflow.vue'
import { useLog } from '../../components/vue/log'
import { covers } from '../items'

const log = useLog()

</script>

<template>
  <Coverflow :items="covers.slice(0, 3)" @change="(e) => log(`Now showing ${e.item.title}`)" />
</template>
