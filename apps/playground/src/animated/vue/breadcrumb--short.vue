<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Breadcrumb from '@registry/vue/breadcrumb.vue'
import { crumbs } from '../items'


</script>

<template>
  <div class="demo-scene scene-page">
    <Breadcrumb :items="crumbs" :max="2" />
    <b class="scene-title">Data table</b><p class="scene-text">Sortable columns, row selection and a sticky header, in six frameworks.</p>
  </div>
</template>
