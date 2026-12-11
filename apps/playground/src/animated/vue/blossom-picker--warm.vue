<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BlossomPicker from '@registry/vue/blossom-picker.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <BlossomPicker :hues="[0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]" :pastels="[20, 50, 80, 10]" @change="(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)" />
</template>
