<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import StoreLocator from '@registry/vue/store-locator.vue'
import { useLog } from '../../components/vue/log'
import { coffeeStores } from '../items'

const log = useLog()

</script>

<template>
  <StoreLocator :heading="'Find a café'" :subheading="'Seven roasters across the city: search, or pick one on the map.'" :stores="coffeeStores" @select="(e) => log(`Store: ${e.id}`)" />
</template>
