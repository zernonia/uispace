<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import SettingsDeveloper from '@registry/vue/settings-developer.vue'
import { useLog } from '../../components/vue/log'
import { usage, keyFromServer } from '../items'

const log = useLog()
const key = ref('uv_live_8f2c1a9e4b7d3f60')
</script>

<template>
  <SettingsDeveloper :heading="'Developers'" :subheading="'Keys, limits and a request to start from.'" :api-key="key" :usage="usage" @rotate="(e) => { key = keyFromServer(e.previous); log('Rotated the key') }" />
</template>
