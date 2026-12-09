<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BlogFeatured from '@registry/vue/blog-featured.vue'
import { useLog } from '../../components/vue/log'
import { featuredPosts } from '../items'

const log = useLog()

</script>

<template>
  <BlogFeatured :heading="'The uiverse journal'" :subheading="'Field notes on motion design, physics and shipping one library to six frameworks.'" :posts="featuredPosts" @open="(e) => log(`Opened ${e.id}`)" />
</template>
