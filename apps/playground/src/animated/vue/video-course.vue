<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import VideoCourse from '@registry/vue/video-course.vue'
import { useLog } from '../../components/vue/log'
import { lessons, coursePoster } from '../items'

const log = useLog()

</script>

<template>
  <VideoCourse :heading="'Learn motion'" :subheading="'Six short lessons.'" :course="'Motion for the web'" :lessons="lessons" :poster="coursePoster" @complete="(e) => log(`${e.done} of ${e.total}`)" />
</template>
