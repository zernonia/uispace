<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import LimelightNav from '@registry/vue/limelight-nav.vue'
import { useLog } from '../../components/vue/log'
import { limelightItems } from '../items'

const log = useLog()

</script>

<template>
  <LimelightNav :items="limelightItems" :value="'likes'" @value-change="(e) => log(`Went to ${e.value}`)" />
</template>
