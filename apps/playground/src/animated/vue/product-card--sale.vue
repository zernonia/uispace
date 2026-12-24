<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProductCard from '@registry/vue/product-card.vue'
import { useLog } from '../../components/vue/log'
import { shoeColors } from '../items'

const log = useLog()

</script>

<template>
  <ProductCard :name="'Trail Runner 2'" :price="96" :compare-at="128" :colors="shoeColors" :rating="4.7" :reviews="312" :badge="'Sale'" @add="(e) => log(`Added ${e.color}, size ${e.size}`)" />
</template>
