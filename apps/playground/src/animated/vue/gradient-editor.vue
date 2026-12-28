<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GradientEditor from '@registry/vue/gradient-editor.vue'
import { useLog } from '../../components/vue/log'
import { duskGradient } from '../items'

const log = useLog()

</script>

<template>
  <GradientEditor :value="duskGradient" :label="'Dusk'" @change="(e) => log(e.css)" />
</template>
