<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProductCard from '@registry/vue/product-card.vue'
import { useLog } from '../../components/vue/log'
import { shoeColors } from '../items'

const log = useLog()

</script>

<template>
  <ProductCard :name="'Field cap'" :price="24" :compare-at="32" :colors="shoeColors" :rating="4.4" :reviews="86" :badge="'Sale'" @add="(e) => log(`Added ${e.color}, size ${e.size}`)" />
</template>
