<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CurveEditor from '@registry/vue/curve-editor.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <CurveEditor :mode="'spring'" :bounce="0.35" :duration="720" :label="'Card opens'" @change="(e) => log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)" />
</template>
