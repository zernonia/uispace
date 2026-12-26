<script setup lang="ts">
// Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
// Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'

const props = defineProps<{ eyebrow?: string; title: string; subtitle?: string; items: ShowcaseItem[]; interval?: number }>()

const controller = createFeaturesShowcase({
  eyebrow: props.eyebrow,
  title: props.title,
  subtitle: props.subtitle,
  items: props.items,
  interval: props.interval,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.eyebrow, (value) => controller.setEyebrow(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.interval, (value) => controller.setInterval(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'features-showcase', controller: controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="features-showcase" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :data-paused="state.paused ? '' : undefined" :data-auto="state.auto ? '' : undefined" :style="{ '--duration': state.duration }">
    <header data-slot="features-showcase-head">
      <p v-if="state.eyebrow" data-slot="block-eyebrow">{{ state.eyebrow }}</p>
      <h2>{{ state.title }}</h2>
      <p v-if="state.subtitle">{{ state.subtitle }}</p>
    </header>
    <div data-slot="features-showcase-layout">
      <div data-slot="features-showcase-list" role="tablist" aria-label="Features" aria-orientation="vertical">
        <button v-for="t in state.tabs" :key="t.id" type="button" role="tab" data-slot="features-showcase-tab" :data-id="t.id" :aria-selected="t.active ? 'true' : 'false'" :tabindex="t.active ? 0 : -1" @click="controller.select(t.id)">
          <strong>{{ t.title }}</strong>
          <span>{{ t.text }}</span>
          <i data-slot="features-showcase-progress" aria-hidden="true"></i>
        </button>
      </div>
      <div data-slot="features-showcase-stage" role="tabpanel" aria-label="Preview">
        <div v-for="sc in state.screens" :key="sc.id" data-slot="features-showcase-screen" :data-side="sc.side">
          <div data-slot="app-window" aria-hidden="true">
            <div data-slot="app-chrome">
              <i></i>
              <i></i>
              <i></i>
              <span v-if="sc.app.url" data-slot="app-url">{{ sc.app.url }}</span>
            </div>
            <div data-slot="app-body">
              <div data-slot="app-side">
                <div data-slot="app-brand"><b>{{ sc.app.mark }}</b><span>{{ sc.app.name }}</span></div>
                <span v-for="nv in sc.app.nav" :key="nv.id" data-slot="app-nav" :data-active="nv.active ? '' : undefined">{{ nv.label }}</span>
              </div>
              <div data-slot="app-main">
                <div data-slot="app-head">
                  <strong>{{ sc.app.heading }}</strong>
                  <span v-if="sc.app.action" data-slot="app-action">{{ sc.app.action }}</span>
                </div>
                <div v-if="sc.app.hasStats" data-slot="app-stats">
                  <div v-for="st in sc.app.stats" :key="st.id" data-slot="app-stat" :style="{ '--i': st.index }">
                    <small>{{ st.label }}</small>
                    <b>{{ st.value }}</b>
                    <em v-if="st.delta">{{ st.delta }}</em>
                  </div>
                </div>
                <div data-slot="app-table">
                  <div data-slot="app-row" data-head="">
                    <span v-for="co in sc.app.columns" :key="co.id">{{ co.label }}</span>
                  </div>
                  <div v-for="rw in sc.app.rows" :key="rw.id" data-slot="app-row" :style="{ '--i': rw.index }">
                    <span data-slot="app-lead"><i>{{ rw.avatar }}</i>{{ rw.lead }}</span>
                    <span v-for="ce in rw.cells" :key="ce.id">{{ ce.text }}</span>
                    <span v-if="rw.status">
                      <em data-slot="app-status" :data-tone="rw.tone">{{ rw.status }}</em>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
