<script setup lang="ts">
// Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
// Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'

const props = defineProps<{ title: string; subtitle?: string; items: FaqEntry[]; placeholder?: string }>()

const controller = createFaqSearch({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  placeholder: props.placeholder,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'faq-search', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="faq-search" data-block="" data-us="" ref="root">
    <header data-slot="block-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
    <div data-slot="faq-search-body">
      <div data-slot="faq-search-field">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-3.5-3.5"></path>
        </svg>
        <input type="search" data-slot="faq-search-input" aria-label="Search questions" autocomplete="off" :placeholder="state.placeholder" />
        <button v-if="state.query" type="button" data-slot="faq-search-clear" aria-label="Clear search" @click="controller.clear()">×</button>
      </div>
      <p data-slot="faq-search-count" role="status">{{ state.count }}</p>
      <div data-slot="faq-search-list">
        <div v-for="f in state.rows" :key="f.id" data-slot="faq-search-item" :data-open="f.open ? '' : undefined" :style="{ '--i': f.index }">
          <h3>
            <button type="button" data-slot="faq-search-question" :aria-expanded="f.open ? 'true' : 'false'" @click="controller.toggle(f.id)">
              <span>
                <span v-for="p in f.question" :key="p.id" :data-hit="p.hit ? '' : undefined">{{ p.text }}</span>
              </span>
              <i aria-hidden="true"></i>
            </button>
          </h3>
          <div data-slot="faq-search-answer">
            <div>
              <p>
                <span v-for="p in f.answer" :key="p.id" :data-hit="p.hit ? '' : undefined">{{ p.text }}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div v-if="state.empty" data-slot="faq-search-empty">
        <p>No questions match “{{ state.query }}”.</p>
        <button type="button" data-slot="button" data-variant="outline" @click="controller.clear()">Clear search</button>
      </div>
    </div>
  </section>
</template>
