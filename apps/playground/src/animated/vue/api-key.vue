<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ApiKey from '@registry/vue/api-key.vue'
import { useLog } from '../../components/vue/log'
import { keyFromServer } from '../items'

const log = useLog()
const key = ref('sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ')
</script>

<template>
  <ApiKey :value="key" :name="'Production key'" :created="'Created 12 Mar 2026 · used 2 minutes ago'" @rotate="(e) => { key = keyFromServer(e.previous); log('Rolled a new key') }" @copy="(e) => log('Copied the key')" />
</template>
