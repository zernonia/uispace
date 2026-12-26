<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Stories from '@registry/vue/stories.vue'
import { useLog } from '../../components/vue/log'
import { tripStories, storyAuthor, storyFace } from '../items'

const log = useLog()

</script>

<template>
  <Stories :items="tripStories" :author="storyAuthor" :avatar="storyFace" :time="'2 h'" @change="(e) => log(`Story ${e.index + 1}: ${e.item.title}`)" @close="(e) => log(`Closed${e.swiped ? ' with a swipe' : ''}`)" @end="(e) => log(`That was the last one`)" />
</template>
