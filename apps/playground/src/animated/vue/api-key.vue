<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ApiKey from '@registry/vue/api-key.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <ApiKey :value="'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'" :name="'Production key'" :created="'Created 12 Mar 2026 · used 2 minutes ago'" @rotate="(e) => log('Rolled a new key')" @copy="(e) => log('Copied the key')" />
</template>
