<script setup lang="ts">
// Generated from registry/not-found/not-found.spec.mjs: edit the spec, then run `pnpm generate`.
// A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNotFound, type PageLink } from '@uispace/core/blocks/not-found'

const props = defineProps<{ code?: string; title: string; subtitle?: string; links?: PageLink[]; placeholder?: string }>()
const emit = defineEmits<{ find: [event: { query: string }]; navigate: [event: { id: string }] }>()

const controller = createNotFound({
  code: props.code,
  title: props.title,
  subtitle: props.subtitle,
  links: props.links,
  placeholder: props.placeholder,
  onFind: (event) => emit('find', event),
  onNavigate: (event) => emit('navigate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.code, (value) => controller.setCode(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.links, (value) => controller.setLinks(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'not-found', controller: controller, agent: {'actions':{'navigate':'Go to one of the suggested places: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="not-found" data-block="" data-us="" ref="root">
    <div data-slot="not-found-layout">
      <p data-slot="not-found-code">
        <span data-slot="sr-only">{{ 'Error ' + state.code }}</span>
        <span v-for="d in state.digits" :key="d.id" data-slot="not-found-digit" aria-hidden="true" :style="{ '--i': d.index }">{{ d.d }}</span>
      </p>
      <h1>{{ state.title }}</h1>
      <p data-slot="not-found-subtitle">{{ state.subtitle }}</p>
      <form data-slot="not-found-search" role="search">
        <input type="search" name="q" aria-label="Search the site" :placeholder="state.placeholder" />
        <button type="submit" data-slot="button" data-variant="solid">Search</button>
      </form>
      <ul v-if="state.links.length" data-slot="not-found-links">
        <li v-for="l in state.links" :key="l.id">
          <button type="button" data-slot="not-found-link" @click="controller.navigate(l.id)"><strong>{{ l.label }}</strong><span>{{ l.text }}</span></button>
        </li>
      </ul>
    </div>
  </section>
</template>
