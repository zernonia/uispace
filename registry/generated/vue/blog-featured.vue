<script setup lang="ts">
// Generated from registry/blog-featured/blog-featured.spec.mjs: edit the spec, then run `pnpm generate`.
// A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBlogFeatured, type FeaturedPost } from '@uispace/core/blocks/blog-featured'

const props = defineProps<{ heading: string; subheading?: string; posts: FeaturedPost[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createBlogFeatured({
  heading: props.heading,
  subheading: props.subheading,
  posts: props.posts,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.posts, (value) => controller.setPosts(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'blog-featured', controller: controller, agent: {'actions':{'feature':'Bring a side post to the front: pass its id.','open':'Open a post: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="blog-featured" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="blog-featured-grid">
      <article v-for="p in state.lead" :key="p.id" data-slot="blog-featured-lead" :style="{ '--hue': p.hue }">
        <div data-slot="blog-featured-cover" aria-hidden="true">
          <img v-if="p.image" data-slot="blog-featured-image" alt="" draggable="false" decoding="async" :src="p.image" />
          <i></i>
          <i></i>
          <span>{{ p.category }}</span>
        </div>
        <p data-slot="blog-featured-meta">{{ p.category }} · {{ p.date }} · {{ p.read }}</p>
        <h3>
          <button type="button" data-slot="blog-featured-link" @click="controller.open(p.id)">{{ p.title }}</button>
        </h3>
        <p>{{ p.excerpt }}</p>
        <p data-slot="blog-featured-author">
          <span aria-hidden="true">
            <img v-if="p.avatar" data-slot="blog-featured-avatar" alt="" draggable="false" decoding="async" :src="p.avatar" />
            {{ p.initials }}
          </span>
          {{ p.author }}
        </p>
      </article>
      <ul data-slot="blog-featured-side">
        <li v-for="p in state.side" :key="p.id" :style="{ '--hue': p.hue, '--i': p.i }">
          <button type="button" data-slot="blog-featured-item" @click="controller.feature(p.id)">
            <span data-slot="blog-featured-thumb" aria-hidden="true">
              <img v-if="p.image" data-slot="blog-featured-image" alt="" draggable="false" decoding="async" :src="p.image" />
            </span>
            <span>
              <small>{{ p.category }} · {{ p.read }}</small>
              <b>{{ p.title }}</b>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>
