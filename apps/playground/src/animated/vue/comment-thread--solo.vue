<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CommentThread from '@registry/vue/comment-thread.vue'
import { useLog } from '../../components/vue/log'
import { thread, threadSolo } from '../items'

const log = useLog()

</script>

<template>
  <CommentThread :comments="threadSolo" @like="(e) => log(`${e.liked ? 'Liked' : 'Unliked'} ${e.id}`)" />
</template>
