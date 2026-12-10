<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import { useLog } from '../../components/vue/log'
import { megaMenus } from '../items'

const log = useLog()

</script>

<template>
  <NavbarMega :brand="'uiverse'" :menus="megaMenus" :links="['Pricing', 'Blog']" :cta="'Get started'" @navigate="(e) => log(`Go to ${e.id}`)" />
</template>
