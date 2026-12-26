<script setup lang="ts">
// Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'

const props = defineProps<{ brand: string; tagline?: string; columns: FooterColumn[]; legal?: string; social?: string[] }>()

const controller = createFooterColumns({
  brand: props.brand,
  tagline: props.tagline,
  columns: props.columns,
  legal: props.legal,
  social: props.social,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.tagline, (value) => controller.setTagline(value))
watch(() => props.columns, (value) => controller.setColumns(value))
watch(() => props.legal, (value) => controller.setLegal(value))
watch(() => props.social, (value) => controller.setSocial(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'footer-columns', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <footer data-slot="footer-columns" data-block="" data-us="" ref="root">
    <div data-slot="footer-columns-top">
      <div data-slot="footer-columns-brand">
        <b><i aria-hidden="true"></i>{{ state.brand }}</b>
        <p>{{ state.tagline }}</p>
      </div>
      <nav v-for="c in state.columns" :key="c.id" data-slot="footer-columns-column" :aria-label="c.title">
        <h3>{{ c.title }}</h3>
        <ul>
          <li v-for="l in c.links" :key="l">
            <a :href="'#' + l.toLowerCase().replace(/\s+/g, '-')">{{ l }}</a>
          </li>
        </ul>
      </nav>
    </div>
    <div data-slot="footer-columns-bottom">
      <small>{{ state.legal }}</small>
      <span data-slot="footer-columns-social">
        <a v-for="n in state.social" :key="n" :href="'#' + n.toLowerCase()" :aria-label="n" :data-icon="n.toLowerCase()"></a>
      </span>
    </div>
  </footer>
</template>
