<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SettingsDeveloper from '@registry/vue/settings-developer.vue'
import { useLog } from '../../components/vue/log'
import { usage } from '../items'

const log = useLog()

</script>

<template>
  <SettingsDeveloper :heading="'Developers'" :subheading="'Keys, limits and a request to start from.'" :api-key="'uv_live_8f2c1a9e4b7d3f60'" :usage="usage" @rotate="(e) => log('Rotated the key')" />
</template>
