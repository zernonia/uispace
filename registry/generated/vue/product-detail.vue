<script setup lang="ts">
// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ name: string; price: number; compareAt?: number; currency?: string; description: string; colors: ProductShade[]; sizes: string[]; details?: ProductInfo[]; rating?: number; reviews?: number }>()
const emit = defineEmits<{ add: [event: { color: string; size: string; qty: number }] }>()

const controller = createProductDetail({
  name: props.name,
  price: props.price,
  compareAt: props.compareAt,
  currency: props.currency,
  description: props.description,
  colors: props.colors,
  sizes: props.sizes,
  details: props.details,
  rating: props.rating,
  reviews: props.reviews,
  onAdd: (event) => emit('add', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.name, (value) => controller.setName(value))
watch(() => props.price, (value) => controller.setPrice(value))
watch(() => props.compareAt, (value) => controller.setCompareAt(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.description, (value) => controller.setDescription(value))
watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.sizes, (value) => controller.setSizes(value))
watch(() => props.details, (value) => controller.setDetails(value))
watch(() => props.rating, (value) => controller.setRating(value))
watch(() => props.reviews, (value) => controller.setReviews(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'product-detail', controller: controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="product-detail" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :style="{ '--hue': state.hue }">
    <div data-slot="product-detail-gallery">
      <div data-slot="product-detail-stage" role="group" aria-roledescription="carousel" aria-label="Product photos">
        <div data-slot="product-detail-strip" :style="{ '--shift': state.shift }">
          <div v-for="s in state.shots" :key="s.id" data-slot="product-detail-shot" :data-view="s.s" :aria-hidden="s.on ? undefined : 'true'">
            <img v-if="s.image" data-slot="product-detail-image" alt="" draggable="false" decoding="async" :src="s.image" />
            <i aria-hidden="true"></i>
          </div>
        </div>
      </div>
      <div data-slot="product-detail-thumbs">
        <button v-for="s in state.shots" :key="s.id" type="button" :data-view="s.s" :aria-current="s.on ? 'true' : undefined" :aria-label="s.label" @click="controller.shot(s.i)">
          <img v-if="s.image" data-slot="product-detail-image" alt="" draggable="false" decoding="async" :src="s.image" />
          <i aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <div data-slot="product-detail-info">
      <div data-slot="product-detail-top">
        <p v-if="state.rating" data-slot="product-detail-rating">
          <span aria-hidden="true" :style="{ '--fill': state.stars }"></span>
          {{ state.rating }}
        </p>
        <span data-slot="product-detail-bag" aria-live="polite" :data-full="state.hasBag ? '' : undefined">
          <i aria-hidden="true"></i>
          <b>{{ state.bag }}</b>
          <span data-slot="sr-only"> in bag</span>
        </span>
      </div>
      <h2>{{ state.name }}</h2>
      <p data-slot="product-detail-price">
        <b>{{ state.price }}</b>
        <s v-if="state.compare">{{ state.compare }}</s>
      </p>
      <p data-slot="product-detail-text">{{ state.description }}</p>
      <div data-slot="product-detail-pick">
        <span>Colour <b>{{ state.colorName }}</b></span>
        <RadioGroup data-part="product-detail-colors" data-variant="swatches" aria-label="Colour" :value="state.colorPick" @value-change="($value: any) => controller.color($value)">
          <Radio v-for="c in state.colors" :key="c.name" :aria-label="c.label" :style="{ '--c': c.hue }" :value="c.v"></Radio>
        </RadioGroup>
      </div>
      <div data-slot="product-detail-pick">
        <span>
          Size
          <em v-if="state.warn" role="alert"> · choose a size</em>
        </span>
        <RadioGroup data-part="product-detail-sizes" data-variant="tiles" aria-label="Size" :data-warn="state.warn ? '' : undefined" :value="state.sizePick" @value-change="($value: any) => controller.size($value)">
          <Radio v-for="s in state.sizes" :key="s.id" :value="s.s">{{ s.s }}</Radio>
        </RadioGroup>
      </div>
      <div data-slot="product-detail-buy">
        <div data-slot="product-detail-qty">
          <button type="button" aria-label="Fewer" :disabled="state.fewest" @click="controller.qty(-1)">−</button>
          <output aria-label="Quantity">{{ state.qty }}</output>
          <button type="button" aria-label="More" @click="controller.qty(1)">+</button>
        </div>
        <button type="button" data-slot="product-detail-add" @click="controller.add()">Add to bag</button>
      </div>
      <div data-slot="product-detail-details">
        <div v-for="d in state.details" :key="d.id" :data-open="d.open ? '' : undefined">
          <button type="button" :aria-expanded="d.open ? 'true' : 'false'" @click="controller.detail(d.id)">{{ d.title }}<i aria-hidden="true"></i></button>
          <div data-slot="product-detail-more"><p>{{ d.text }}</p></div>
        </div>
      </div>
    </div>
  </section>
</template>
