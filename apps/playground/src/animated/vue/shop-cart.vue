<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ShopCart from '@registry/vue/shop-cart.vue'
import { useLog } from '../../components/vue/log'
import { shoeColors, cart } from '../items'

const log = useLog()

</script>

<template>
  <ShopCart :heading="'Shop'" :subheading="'Pick a colour and size, add it, check out.'" :name="'Trail Runner 2'" :price="128" :compare-at="160" :colors="shoeColors" :sizes="['7', '8', '9', '10', '11']" :rating="4.7" :reviews="312" :badge="'New'" :lines="cart.slice(1)" @add="(e) => log(`Added ${e.color}, size ${e.size}`)" @checkout="(e) => log(`Checkout ${e.total}`)" />
</template>
