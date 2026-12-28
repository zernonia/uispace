<script setup lang="ts">
// Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
// A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'

const props = defineProps<{ pages: FlipPage[]; page?: number; ratio?: number; label?: string }>()
const emit = defineEmits<{ pageChange: [event: { page: number; pages: number[] }] }>()
defineSlots<{ sheet?(props: { leaf: FlipPage }): unknown }>()

const controller = createFlipbook({
  pages: props.pages,
  page: props.page,
  ratio: props.ratio,
  label: props.label,
  onPageChange: (event) => emit('pageChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.pages, (value) => controller.setPages(value))
watch(() => props.page, (value) => controller.setPage(value))
watch(() => props.ratio, (value) => controller.setRatio(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flipbook', controller: controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="flipbook" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="flipbook-stage">
      <article v-for="p in state.pages" :key="p.id" data-slot="flipbook-page" :data-index="state.pages.indexOf(p)" :data-tinted="p.color ? '' : undefined" :data-full="p.image && !p.text ? '' : undefined" :style="{ '--tint': p.color ?? '' }">
        <slot name="sheet" :leaf="p">
          <img v-if="p.image" draggable="false" decoding="async" :src="p.image ?? ''" :alt="p.alt ?? ''" />
          <div v-if="p.eyebrow || p.title || p.text" data-slot="flipbook-words">
            <small v-if="p.eyebrow">{{ p.eyebrow ?? '' }}</small>
            <h3 v-if="p.title">{{ p.title ?? '' }}</h3>
            <p v-if="p.text">{{ p.text ?? '' }}</p>
          </div>
        </slot>
      </article>
      <div data-slot="flipbook-paper" aria-hidden="true"></div>
      <div data-slot="flipbook-cast" aria-hidden="true"><i></i></div>
      <div data-slot="flipbook-gloss" aria-hidden="true"><i></i></div>
    </div>
    <footer data-slot="flipbook-foot">
      <button type="button" data-slot="flipbook-step" aria-label="Previous page" :disabled="state.first" @click="controller.previous()">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.500 4-4 4 4 4"></path></svg>
      </button>
      <span aria-hidden="true">{{ state.place }}</span>
      <span data-slot="sr-only" role="status">{{ state.said }}</span>
      <button type="button" data-slot="flipbook-step" aria-label="Next page" :disabled="state.final" @click="controller.next()">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.500 4 4 4-4 4"></path></svg>
      </button>
    </footer>
  </section>
</template>
