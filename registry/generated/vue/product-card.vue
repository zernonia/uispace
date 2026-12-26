<script setup lang="ts">
// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProductCard, type ProductColor } from '@uispace/core/product-card'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ name: string; price: number; compareAt?: number; currency?: string; colors: ProductColor[]; sizes?: string[]; rating?: number; reviews?: number; badge?: string }>()
const emit = defineEmits<{ add: [event: { color: string; size: string }] }>()

const controller = createProductCard({
  name: props.name,
  price: props.price,
  compareAt: props.compareAt,
  currency: props.currency,
  colors: props.colors,
  sizes: props.sizes,
  rating: props.rating,
  reviews: props.reviews,
  badge: props.badge,
  onAdd: (event) => emit('add', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.name, (value) => controller.setName(value))
watch(() => props.price, (value) => controller.setPrice(value))
watch(() => props.compareAt, (value) => controller.setCompareAt(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.sizes, (value) => controller.setSizes(value))
watch(() => props.rating, (value) => controller.setRating(value))
watch(() => props.reviews, (value) => controller.setReviews(value))
watch(() => props.badge, (value) => controller.setBadge(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'product-card', controller: controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <article data-slot="product-card" data-us="" ref="root" :style="{ '--hue': state.hue }">
    <div data-slot="product-card-media">
      <div data-slot="product-card-strip" aria-hidden="true" :style="{ '--shift': state.shift }">
        <span v-for="c in state.colors" :key="c.id" data-slot="product-card-shot" :style="{ '--hue': c.hue }">
          <img v-if="c.image" data-slot="product-card-image" alt="" draggable="false" decoding="async" :src="c.image" />
          <i></i>
        </span>
      </div>
      <span v-if="state.badge" data-slot="product-card-badge">{{ state.badge }}</span>
      <button type="button" data-slot="product-card-save" :aria-label="state.saveLabel" :aria-pressed="state.saved ? 'true' : 'false'" @click="controller.save()"></button>
    </div>
    <div data-slot="product-card-body">
      <div data-slot="product-card-title">
        <h3>{{ state.name }}</h3>
        <small v-if="state.rating">{{ state.rating }} {{ state.reviews }}</small>
      </div>
      <p data-slot="product-card-price">
        <b>{{ state.price }}</b>
        <template v-if="state.was">
          <s>{{ state.was }}</s>
          <em>{{ state.off }}</em>
        </template>
      </p>
      <RadioGroup data-part="product-card-colors" data-variant="swatches" aria-label="Colour" :value="state.colorPick" @value-change="($value: any) => controller.pickColor($value)">
        <Radio v-for="c in state.colors" :key="c.id" :aria-label="c.name" :style="{ '--hue': c.hue }" :value="c.v"></Radio>
        <small>{{ state.colorName }}</small>
      </RadioGroup>
      <template v-if="state.hasSizes">
        <RadioGroup data-part="product-card-sizes" data-variant="tiles" aria-label="Size" :data-warn="state.warn ? '' : undefined" :value="state.sizePick" @value-change="($value: any) => controller.pickSize($value)">
          <Radio v-for="s in state.sizes" :key="s.id" :value="s.id">{{ s.label }}</Radio>
        </RadioGroup>
      </template>
      <button type="button" data-slot="product-card-add" :data-added="state.added ? '' : undefined" :data-warn="state.warn ? '' : undefined" @click="controller.add()"><span aria-live="polite">{{ state.addLabel }}</span></button>
    </div>
  </article>
</template>
