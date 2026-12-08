<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Editable from '@registry/vue/editable.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <Editable :value="''" :placeholder="'Name this board'" @value-change="(e) => log(`Renamed to “${e.value}”`)" />
</template>
