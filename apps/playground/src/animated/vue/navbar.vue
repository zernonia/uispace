<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Navbar from '@registry/vue/navbar.vue'
import { useLog } from '../../components/vue/log'
import { navLinks } from '../items'

const log = useLog()

</script>

<template>
  <Navbar :brand="'Northwind'" :links="navLinks" :value="'product'" :cta="'Get started'" @navigate="(e) => log(`Went to ${e.id}`)" />
</template>
