<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BlossomPicker from '@registry/vue/blossom-picker.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <BlossomPicker :selected="15" :shade="64" @change="(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)" />
</template>
