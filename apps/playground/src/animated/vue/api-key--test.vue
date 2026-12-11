<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ApiKey from '@registry/vue/api-key.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <ApiKey :value="'sk_test_4eC39HqLyjWDarjtT1zdp7dc'" :name="'Test key'" :created="'Created today · never used'" :key-prefix="'sk_test_'" @rotate="(e) => log('Rolled a new key')" @copy="(e) => log('Copied the key')" />
</template>
