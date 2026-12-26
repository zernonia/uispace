<script setup lang="ts">
// Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'

const props = defineProps<{ text: string; sources: Citation[]; label?: string }>()
const emit = defineEmits<{ open: [event: { index: number }] }>()

const controller = createInlineCitation({
  text: props.text,
  sources: props.sources,
  label: props.label,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.text, (value) => controller.setText(value))
watch(() => props.sources, (value) => controller.setSources(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'inline-citation', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="inline-citation" role="group" data-us="" ref="root" :aria-label="state.label">
    <p data-slot="inline-citation-text">
      <span v-for="x in state.parts" :key="x.id">
        <template v-if="x.cite">
          <a data-slot="inline-citation-mark" target="_blank" rel="noopener" :href="x.href" :data-id="x.id" :data-n="x.n" :data-on="state.at === x.id ? '' : undefined" :aria-label="x.label" :aria-describedby="state.at === x.id ? 'inline-citation-source' : undefined">{{ x.text }}</a>
        </template>
        <template v-else>
          {{ x.text }}
        </template>
      </span>
    </p>
    <div v-if="state.open" data-slot="inline-citation-card" id="inline-citation-source" popover="manual" :data-up="state.up ? '' : undefined" :style="{ '--x': state.x, '--y': state.y }">
      <span data-slot="inline-citation-site">
        <i aria-hidden="true">{{ state.source.n }}</i>
        {{ state.source.site }}
        <time v-if="state.source.date">{{ state.source.date }}</time>
      </span>
      <a data-slot="inline-citation-title" target="_blank" rel="noopener" tabindex="-1" :href="state.source.url">{{ state.source.title }}</a>
      <blockquote v-if="state.source.quote">{{ state.source.quote }}</blockquote>
    </div>
  </div>
</template>
