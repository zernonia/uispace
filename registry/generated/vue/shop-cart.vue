<script setup lang="ts">
// Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createShopCart, type ProductColor, type OrderLine } from '@uispace/core/blocks/shop-cart'
import ProductCard from './product-card.vue'
import OrderSummary from './order-summary.vue'

const props = defineProps<{ heading?: string; subheading?: string; name: string; price: number; compareAt?: number; colors: ProductColor[]; sizes?: string[]; rating?: number; reviews?: number; badge?: string; lines?: OrderLine[]; freeOver?: number }>()
const emit = defineEmits<{ add: [event: { color: string; size: string }]; checkout: [event: { total: number }] }>()

const controller = createShopCart({
  heading: props.heading,
  subheading: props.subheading,
  name: props.name,
  price: props.price,
  compareAt: props.compareAt,
  colors: props.colors,
  sizes: props.sizes,
  rating: props.rating,
  reviews: props.reviews,
  badge: props.badge,
  lines: props.lines,
  freeOver: props.freeOver,
  onAdd: (event) => emit('add', event),
  onCheckout: (event) => emit('checkout', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.name, (value) => controller.setName(value))
watch(() => props.price, (value) => controller.setPrice(value))
watch(() => props.compareAt, (value) => controller.setCompareAt(value))
watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.sizes, (value) => controller.setSizes(value))
watch(() => props.rating, (value) => controller.setRating(value))
watch(() => props.reviews, (value) => controller.setReviews(value))
watch(() => props.badge, (value) => controller.setBadge(value))
watch(() => props.lines, (value) => controller.setLines(value))
watch(() => props.freeOver, (value) => controller.setFreeOver(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'shop-cart', controller: controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="shop-cart" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="shop-cart-grid">
      <ProductCard :name="state.name" :price="state.price" :compare-at="state.compareAt" :colors="state.colors" :sizes="state.sizes" :rating="state.rating" :reviews="state.reviews" :badge="state.badge" @add="controller.add($event.color, $event.size)" />
      <OrderSummary :lines="state.lines" :free-over="state.freeOver" @checkout="controller.checkout($event.total)" />
    </div>
  </section>
</template>
