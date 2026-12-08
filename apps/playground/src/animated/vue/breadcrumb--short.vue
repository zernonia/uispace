<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Breadcrumb from '@registry/vue/breadcrumb.vue'
import { crumbs } from '../items'


</script>

<template>
  <Breadcrumb :items="crumbs" :max="2" />
</template>
