<script setup lang="ts">
// Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading on one side and questions on the other; one answer opens at a time, its height easing open.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'

const props = defineProps<{ title: string; subtitle?: string; items: Faq[]; open?: string }>()

const controller = createFaqSplit({
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  open: props.open,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.open, (value) => controller.setOpen(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'faq-split', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="faq-split" data-block="" data-us="" ref="root">
    <div data-slot="faq-split-layout">
      <header data-slot="faq-split-head"><h2>{{ state.title }}</h2><p>{{ state.subtitle }}</p></header>
      <div data-slot="faq-split-list">
        <div v-for="f in state.rows" :key="f.id" data-slot="faq-split-item" :data-open="f.open ? '' : undefined">
          <h3>
            <button type="button" data-slot="faq-split-question" :aria-expanded="f.open ? 'true' : 'false'" @click="controller.toggle(f.id)"><span>{{ f.question }}</span><i aria-hidden="true"></i></button>
          </h3>
          <div data-slot="faq-split-answer"><div><p>{{ f.answer }}</p></div></div>
        </div>
      </div>
    </div>
  </section>
</template>
