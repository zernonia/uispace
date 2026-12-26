<script setup lang="ts">
// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'

const props = defineProps<{ comments: ThreadComment[] }>()
const emit = defineEmits<{ like: [event: { id: string; liked: boolean }] }>()

const controller = createCommentThread({
  comments: props.comments,
  onLike: (event) => emit('like', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.comments, (value) => controller.setComments(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'comment-thread', controller: controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <ul data-slot="comment-thread" data-us="" ref="root">
    <li v-for="c in state.comments" :key="c.id" data-slot="comment-thread-item" :style="{ '--i': c.i }">
      <article data-slot="comment-thread-comment">
        <span data-slot="comment-thread-avatar" aria-hidden="true" :style="{ '--hue': c.hue }">
          <img v-if="c.avatar" data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" :src="c.avatar" />
          {{ c.initials }}
        </span>
        <div data-slot="comment-thread-body">
          <p data-slot="comment-thread-meta"><b>{{ c.author }}</b><time>{{ c.time }}</time></p>
          <p data-slot="comment-thread-text">{{ c.text }}</p>
          <div data-slot="comment-thread-actions">
            <button type="button" data-slot="comment-thread-like" :aria-pressed="c.liked ? 'true' : 'false'" @click="controller.like(c.id)"><span aria-hidden="true">♥</span>{{ c.likes }}</button>
            <button v-if="c.hasReplies" type="button" data-slot="comment-thread-toggle" :aria-expanded="c.open ? 'true' : 'false'" @click="controller.toggle(c.id)">{{ c.toggleLabel }}</button>
          </div>
        </div>
      </article>
      <ul v-if="c.open" data-slot="comment-thread-replies">
        <li v-for="r in c.replies" :key="r.id" data-slot="comment-thread-item" :style="{ '--i': r.i }">
          <article data-slot="comment-thread-comment">
            <span data-slot="comment-thread-avatar" aria-hidden="true" :style="{ '--hue': r.hue }">
              <img v-if="r.avatar" data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" :src="r.avatar" />
              {{ r.initials }}
            </span>
            <div data-slot="comment-thread-body">
              <p data-slot="comment-thread-meta"><b>{{ r.author }}</b><time>{{ r.time }}</time></p>
              <p data-slot="comment-thread-text">{{ r.text }}</p>
              <div data-slot="comment-thread-actions">
                <button type="button" data-slot="comment-thread-like" :aria-pressed="r.liked ? 'true' : 'false'" @click="controller.like(r.id)"><span aria-hidden="true">♥</span>{{ r.likes }}</button>
              </div>
            </div>
          </article>
        </li>
      </ul>
    </li>
  </ul>
</template>
