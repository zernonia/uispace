<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProductGrid from '@registry/vue/product-grid.vue'
import { useLog } from '../../components/vue/log'
import { shopItems } from '../items'

const log = useLog()

</script>

<template>
  <ProductGrid :heading="'New this season'" :subheading="'Made for long days outside.'" :items="shopItems" @add="(e) => log(`Added ${e.id}`)" />
</template>
