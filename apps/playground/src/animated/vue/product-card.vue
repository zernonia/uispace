<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProductCard from '@registry/vue/product-card.vue'
import { useLog } from '../../components/vue/log'
import { shoeColors } from '../items'

const log = useLog()

</script>

<template>
  <ProductCard :name="'Trail Runner 2'" :price="128" :compare-at="160" :colors="shoeColors" :sizes="['7', '8', '9', '10', '11']" :rating="4.7" :reviews="312" :badge="'New'" @add="(e) => log(`Added ${e.color}, size ${e.size}`)" />
</template>
