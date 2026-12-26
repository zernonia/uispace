<script setup lang="ts">
// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; items: ShopItem[]; currency?: string }>()
const emit = defineEmits<{ add: [event: { id: string }] }>()

const controller = createProductGrid({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
  currency: props.currency,
  onAdd: (event) => emit('add', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'product-grid', controller: controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="product-grid" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="product-grid-head">
      <div><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></div>
      <RadioGroup data-part="product-grid-sort" data-variant="chips" aria-label="Sort" :value="state.sortPick" @value-change="($value: any) => controller.sort($value)">
        <Radio v-for="s in state.sorts" :key="s.id" :value="s.id">{{ s.label }}</Radio>
      </RadioGroup>
    </header>
    <div data-slot="product-grid-bar">
      <RadioGroup data-part="product-grid-cats" data-variant="chips" aria-label="Category" :value="state.catPick" @value-change="($value: any) => controller.cat($value)">
        <Radio v-for="c in state.cats" :key="c.id" :value="c.id">{{ c.label }}</Radio>
      </RadioGroup>
      <small aria-live="polite">{{ state.count }}</small>
    </div>
    <ul data-slot="product-grid-list">
      <li v-for="x in state.items" :key="x.key" data-slot="product-grid-card" :style="{ '--i': x.i, '--hue': x.hue }">
        <div data-slot="product-grid-media">
          <img v-if="x.image" data-slot="product-grid-image" alt="" draggable="false" decoding="async" :src="x.image" />
          <i aria-hidden="true"></i>
          <span v-if="x.badge" data-slot="product-grid-badge">{{ x.badge }}</span>
          <button type="button" data-slot="product-grid-save" :aria-pressed="x.saved ? 'true' : 'false'" :aria-label="x.saveLabel" @click="controller.save(x.id)"></button>
          <button type="button" data-slot="product-grid-add" :data-added="x.added ? '' : undefined" @click="controller.add(x.id)">{{ x.addLabel }}</button>
        </div>
        <div data-slot="product-grid-body">
          <span>
            <b>{{ x.name }}</b>
            <small>
              {{ x.category }}
              <span v-if="x.stars"> · {{ x.stars }}</span>
            </small>
          </span>
          <b>{{ x.money }}</b>
        </div>
      </li>
    </ul>
  </section>
</template>
