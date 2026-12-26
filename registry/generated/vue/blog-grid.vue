<script setup lang="ts">
// Generated from registry/blog-grid/blog-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBlogGrid, type Post } from '@uispace/core/blocks/blog-grid'

const props = defineProps<{ title: string; subtitle?: string; posts: Post[]; all?: string }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createBlogGrid({
  title: props.title,
  subtitle: props.subtitle,
  posts: props.posts,
  all: props.all,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.posts, (value) => controller.setPosts(value))
watch(() => props.all, (value) => controller.setAll(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'blog-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','open':'Open a post: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="blog-grid" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="blog-grid-chips" role="group" aria-label="Categories">
      <button v-for="c in state.chips" :key="c.id" type="button" data-slot="blog-grid-chip" :aria-pressed="c.on ? 'true' : 'false'" @click="controller.filter(c.id)">{{ c.label }}</button>
    </div>
    <ul data-slot="blog-grid-list">
      <li v-for="p in state.cards" :key="p.id" data-slot="blog-grid-card" :style="{ '--i': p.index, '--hue': p.hue }">
        <div data-slot="blog-grid-cover" aria-hidden="true">
          <img v-if="p.image" data-slot="blog-grid-image" alt="" draggable="false" decoding="async" :src="p.image" />
          <span>{{ p.category }}</span>
        </div>
        <div data-slot="blog-grid-body">
          <p data-slot="blog-grid-meta">{{ p.when }} · {{ p.read }}</p>
          <h3>
            <button type="button" data-slot="blog-grid-link" @click="controller.open(p.id)">{{ p.title }}</button>
          </h3>
          <p data-slot="blog-grid-excerpt">{{ p.excerpt }}</p>
          <p data-slot="blog-grid-author">By {{ p.author }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
