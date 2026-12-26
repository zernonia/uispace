<script setup lang="ts">
// Generated from registry/delivery-tracker/delivery-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDeliveryTracker, type MapRoute, type MapMarker, type DeliveryOrder } from '@uispace/maps/blocks/delivery-tracker'
import RouteMap from './route-map.vue'
import Steps from './steps.vue'
import DataList from './data-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; route: MapRoute; stops?: MapMarker[]; order: DeliveryOrder }>()
const emit = defineEmits<{ delivered: [event: { id: string }] }>()

const controller = createDeliveryTracker({
  heading: props.heading,
  subheading: props.subheading,
  route: props.route,
  stops: props.stops,
  order: props.order,
  onDelivered: (event) => emit('delivered', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.route, (value) => controller.setRoute(value))
watch(() => props.stops, (value) => controller.setStops(value))
watch(() => props.order, (value) => controller.setOrder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'delivery-tracker', controller: controller, agent: {'actions':{'arrive':'Mark the order delivered.','reset':'Start the trip again from the beginning.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="delivery-tracker" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="delivery-tracker-grid">
      <div data-slot="delivery-tracker-map">
        <RouteMap :routes="state.routes" :stops="state.stops" @arrive="controller.arrive()" />
      </div>
      <article data-slot="block-panel" data-panel="order">
        <header data-slot="block-panel-head"><h3>{{ state.orderId }}</h3></header>
        <div data-slot="delivery-tracker-status" role="status" :data-done="state.delivered ? '' : undefined"><b>{{ state.status }}</b><small>{{ state.eta }}</small></div>
        <Steps :items="state.steps" :current="state.current" />
        <div data-slot="delivery-tracker-courier">
          <span data-slot="delivery-tracker-avatar" aria-hidden="true">
            <img v-if="state.photo" alt="" decoding="async" :src="state.photo" />
            {{ state.initials }}
          </span>
          <span>
            <b>{{ state.courier }}</b>
            <small>{{ state.vehicle }}</small>
          </span>
        </div>
        <div data-slot="delivery-tracker-where">
          <small>From {{ state.place }}</small>
          <b>{{ state.address }}</b>
        </div>
        <DataList :items="state.items" />
        <p data-slot="delivery-tracker-total"><span>Total</span><b>{{ state.total }}</b></p>
      </article>
    </div>
  </section>
</template>
