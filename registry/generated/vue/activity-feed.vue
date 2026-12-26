<script setup lang="ts">
// Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
// An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createActivityFeed, type FeedItem } from '@uispace/core/blocks/activity-feed'
import RelativeTime from './relative-time.vue'
import ReactionBar from './reaction-bar.vue'
import Loader from './loader.vue'

const props = defineProps<{ heading?: string; subheading?: string; items: FeedItem[]; pageSize?: number; delay?: number }>()
const emit = defineEmits<{ more: [event: { shown: number }] }>()

const controller = createActivityFeed({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
  pageSize: props.pageSize,
  delay: props.delay,
  onMore: (event) => emit('more', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.pageSize, (value) => controller.setPageSize(value))
watch(() => props.delay, (value) => controller.setDelay(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'activity-feed', controller: controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="activity-feed" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="activity-feed-card" :aria-busy="state.loading ? 'true' : 'false'">
      <ul>
        <li v-for="x in state.list" :key="x.id">
          <span data-slot="social-post-avatar" aria-hidden="true">
            <img v-if="x.avatar" alt="" decoding="async" :src="x.avatar" />
            {{ x.initials }}
          </span>
          <div>
            <p><b>{{ x.who }}</b> {{ x.action }} <b>{{ x.target }}</b></p>
            <small><RelativeTime :date="x.at" /></small>
            <ReactionBar :reactions="x.reactions" />
          </div>
        </li>
      </ul>
      <div v-if="state.loading" data-slot="activity-feed-loading"><Loader label="Loading activity" size="sm" /></div>
      <button v-if="state.more" type="button" data-slot="button" data-variant="outline" :disabled="state.loading" @click="controller.more()">{{ state.moreLabel }}</button>
      <p v-if="state.end" data-slot="block-note">That’s everything.</p>
    </div>
  </section>
</template>
