<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ApiKey from '@registry/vue/api-key.vue'
import { useLog } from '../../components/vue/log'
import { keyFromServer } from '../items'

const log = useLog()
const key = ref('sk_test_4eC39HqLyjWDarjtT1zdp7dc')
</script>

<template>
  <ApiKey :value="key" :name="'Test key'" :created="'Created today · never used'" :key-prefix="'sk_test_'" @rotate="(e) => { key = keyFromServer(e.previous); log('Rolled a new key') }" @copy="(e) => log('Copied the key')" />
</template>
