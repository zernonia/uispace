<script setup lang="ts">
// Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
// A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCaseStudy, type CaseMetric } from '@uispace/core/blocks/case-study'

const props = defineProps<{ company: string; quote: string; author: string; byline?: string; metrics: CaseMetric[]; hue?: number; link?: string }>()
const emit = defineEmits<{ read: [event: Record<string, never>] }>()

const controller = createCaseStudy({
  company: props.company,
  quote: props.quote,
  author: props.author,
  byline: props.byline,
  metrics: props.metrics,
  hue: props.hue,
  link: props.link,
  onRead: (event) => emit('read', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.company, (value) => controller.setCompany(value))
watch(() => props.quote, (value) => controller.setQuote(value))
watch(() => props.author, (value) => controller.setAuthor(value))
watch(() => props.byline, (value) => controller.setByline(value))
watch(() => props.metrics, (value) => controller.setMetrics(value))
watch(() => props.hue, (value) => controller.setHue(value))
watch(() => props.link, (value) => controller.setLink(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'case-study', controller: controller, agent: {'actions':{'read':'Open the full story.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="case-study" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :style="{ '--hue': state.hue }">
    <div data-slot="case-study-card">
      <div data-slot="case-study-quote">
        <p data-slot="case-study-company">
          <i aria-hidden="true">{{ state.mark }}</i>
          {{ state.company }}
        </p>
        <blockquote><p>{{ state.quote }}</p></blockquote>
        <div data-slot="case-study-author">
          <span aria-hidden="true">{{ state.initials }}</span>
          <b>{{ state.author }}</b>
          <small>{{ state.byline }}</small>
        </div>
        <button type="button" data-slot="case-study-link" @click="controller.read()">{{ state.link }}<i aria-hidden="true">→</i></button>
      </div>
      <dl data-slot="case-study-metrics">
        <div v-for="m in state.metrics" :key="m.id" data-slot="case-study-metric" :style="{ '--i': m.i, '--n': m.n }">
          <dt>{{ m.label }}</dt>
          <dd>
            <span aria-hidden="true">{{ m.prefix }}<b></b>{{ m.suffix }}</span>
            <span data-slot="sr-only">{{ m.spoken }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
