<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BlogGrid from '@registry/vue/blog-grid.vue'
import { useLog } from '../../components/vue/log'
import { posts } from '../items'

const log = useLog()

</script>

<template>
  <BlogGrid :title="'From the blog'" :subtitle="'Notes on motion, physics and shipping components to six frameworks.'" :posts="posts" @open="(e) => log(`Opened ${e.id}`)" />
</template>
