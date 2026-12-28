<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GradientEditor from '@registry/vue/gradient-editor.vue'
import { useLog } from '../../components/vue/log'
import { duskGradient, wheelGradient } from '../items'

const log = useLog()

</script>

<template>
  <GradientEditor :value="wheelGradient" :label="'Wheel'" @change="(e) => log(e.css)" />
</template>
