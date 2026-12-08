<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FooterColumns from '@registry/vue/footer-columns.vue'
import { footerColumns } from '../items'


</script>

<template>
  <FooterColumns :brand="'Northwind'" :tagline="'Interfaces that move the way people expect.'" :columns="footerColumns" :legal="'© 2026 Northwind Labs All rights reserved.'" />
</template>
