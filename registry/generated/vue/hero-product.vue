<script setup lang="ts">
// Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroProduct, type HeroAction, type AppScreen } from '@uispace/core/blocks/hero-product'

const props = defineProps<{ badge?: string; title: string; highlight?: string; subtitle?: string; primary?: string; secondary?: string; note?: string; app: AppScreen }>()
const emit = defineEmits<{ action: [event: HeroAction] }>()

const controller = createHeroProduct({
  badge: props.badge,
  title: props.title,
  highlight: props.highlight,
  subtitle: props.subtitle,
  primary: props.primary,
  secondary: props.secondary,
  note: props.note,
  app: props.app,
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.badge, (value) => controller.setBadge(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.highlight, (value) => controller.setHighlight(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.primary, (value) => controller.setPrimary(value))
watch(() => props.secondary, (value) => controller.setSecondary(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.app, (value) => controller.setApp(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-product', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-product" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-product-copy">
      <span v-if="state.badge" data-slot="hero-product-badge">{{ state.badge }}</span>
      <h1 data-slot="hero-product-title">
        {{ state.before }}
        <mark v-if="state.mark" data-slot="hero-product-mark">
          {{ state.mark }}
          <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
          </svg>
        </mark>
        {{ state.after }}
      </h1>
      <p v-if="state.subtitle" data-slot="hero-product-subtitle">{{ state.subtitle }}</p>
      <div data-slot="hero-product-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" @click="controller.act('primary')">{{ state.primary }}</button>
        <button v-if="state.secondary" type="button" data-slot="button" data-variant="outline" data-size="lg" @click="controller.act('secondary')">{{ state.secondary }}</button>
      </div>
      <p v-if="state.note" data-slot="hero-product-note">{{ state.note }}</p>
    </div>
    <div data-slot="hero-product-stage">
      <div data-slot="app-window" aria-hidden="true">
        <div data-slot="app-chrome">
          <i></i>
          <i></i>
          <i></i>
          <span v-if="state.app.url" data-slot="app-url">{{ state.app.url }}</span>
        </div>
        <div data-slot="app-body">
          <div data-slot="app-side">
            <div data-slot="app-brand">
              <b>{{ state.app.mark }}</b>
              <span>{{ state.app.name }}</span>
            </div>
            <span v-for="nv in state.app.nav" :key="nv.id" data-slot="app-nav" :data-active="nv.active ? '' : undefined">{{ nv.label }}</span>
          </div>
          <div data-slot="app-main">
            <div data-slot="app-head">
              <strong>{{ state.app.heading }}</strong>
              <span v-if="state.app.action" data-slot="app-action">{{ state.app.action }}</span>
            </div>
            <div v-if="state.app.hasStats" data-slot="app-stats">
              <div v-for="st in state.app.stats" :key="st.id" data-slot="app-stat" :style="{ '--i': st.index }">
                <small>{{ st.label }}</small>
                <b>{{ st.value }}</b>
                <em v-if="st.delta">{{ st.delta }}</em>
              </div>
            </div>
            <div data-slot="app-table">
              <div data-slot="app-row" data-head="">
                <span v-for="co in state.app.columns" :key="co.id">{{ co.label }}</span>
              </div>
              <div v-for="rw in state.app.rows" :key="rw.id" data-slot="app-row" :style="{ '--i': rw.index }">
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
  </section>
</template>
