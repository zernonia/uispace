<script setup lang="ts">
// Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
// A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSocialPost, type Reaction, type ThreadComment } from '@uispace/core/blocks/social-post'
import ReactionBar from './reaction-bar.vue'
import Clipboard from './clipboard.vue'
import CommentThread from './comment-thread.vue'

const props = defineProps<{ heading?: string; subheading?: string; author: string; avatar?: string; byline?: string; time: string; text: string; image?: string; reactions: Reaction[]; comments: ThreadComment[]; link?: string }>()
const emit = defineEmits<{ follow: [event: { following: boolean }] }>()

const controller = createSocialPost({
  heading: props.heading,
  subheading: props.subheading,
  author: props.author,
  avatar: props.avatar,
  byline: props.byline,
  time: props.time,
  text: props.text,
  image: props.image,
  reactions: props.reactions,
  comments: props.comments,
  link: props.link,
  onFollow: (event) => emit('follow', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.author, (value) => controller.setAuthor(value))
watch(() => props.avatar, (value) => controller.setAvatar(value))
watch(() => props.byline, (value) => controller.setByline(value))
watch(() => props.time, (value) => controller.setTime(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.image, (value) => controller.setImage(value))
watch(() => props.reactions, (value) => controller.setReactions(value))
watch(() => props.comments, (value) => controller.setComments(value))
watch(() => props.link, (value) => controller.setLink(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'social-post', controller: controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="social-post" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <article data-slot="social-post-card">
      <header>
        <span data-slot="social-post-avatar" aria-hidden="true">
          <img v-if="state.avatar" alt="" decoding="async" :src="state.avatar" />
          {{ state.initials }}
        </span>
        <div>
          <b>{{ state.author }}</b>
          <small>{{ state.byline }} · {{ state.time }}</small>
        </div>
        <button type="button" data-slot="button" data-variant="outline" :aria-pressed="state.following ? 'true' : 'false'" @click="controller.follow()">{{ state.followLabel }}</button>
      </header>
      <p data-slot="social-post-text">{{ state.text }}</p>
      <img v-if="state.image" data-slot="social-post-image" alt="" decoding="async" :src="state.image" />
      <footer>
        <ReactionBar :reactions="state.reactions" />
        <Clipboard :value="state.link" />
      </footer>
      <p data-slot="block-note">{{ state.commentsText }}</p>
      <CommentThread :comments="state.comments" />
    </article>
  </section>
</template>
