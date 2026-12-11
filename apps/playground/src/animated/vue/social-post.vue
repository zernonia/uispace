<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SocialPost from '@registry/vue/social-post.vue'
import { useLog } from '../../components/vue/log'
import { postImage, reactions, thread, postAvatar } from '../items'

const log = useLog()

</script>

<template>
  <SocialPost :heading="'From the community'" :subheading="''" :author="'Maya Chen'" :avatar="postAvatar" :byline="'Design engineer'" :time="'2h'" :text="'Shipped the blossom picker today: a colour picker that opens like a flower. Petals fold into the centre when you are done.'" :image="postImage" :reactions="reactions" :comments="thread" @follow="(e) => log(e.following ? 'Following' : 'Unfollowed')" />
</template>
