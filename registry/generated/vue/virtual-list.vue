<script setup lang="ts">
// Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ items: VirtualItem[]; estimate?: number; show?: string; follow?: boolean; label?: string }>(), { follow: undefined })
const emit = defineEmits<{ endReached: [event: { count: number }] }>()
defineSlots<{ item?(props: { item: VirtualItem }): unknown }>()

const controller = createVirtualList({
  items: props.items,
  estimate: props.estimate,
  show: props.show,
  follow: props.follow,
  label: props.label,
  onEndReached: (event) => emit('endReached', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.estimate, (value) => controller.setEstimate(value))
watch(() => props.show, (value) => controller.setShow(value))
watch(() => props.follow, (value) => controller.setFollow(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'virtual-list', controller: controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="virtual-list" role="region" tabindex="0" data-us="" ref="root" :aria-label="state.label">
    <div data-slot="virtual-list-rows" role="list" :style="{ '--tall': state.height }">
      <div v-for="r in state.rows" :key="r.id" data-slot="virtual-list-row" role="listitem" :data-id="r.id" :aria-setsize="r.size" :aria-posinset="r.at" :style="{ '--y': r.y }">
        <slot name="item" :item="r.item">
          <div data-slot="virtual-list-line">
            <img v-if="r.item.image" alt="" draggable="false" decoding="async" :src="r.item.image ?? ''" />
            <div data-slot="virtual-list-words">
              <span>
                <b>{{ r.item.title ?? '' }}</b>
                <small v-if="r.item.meta">{{ r.item.meta ?? '' }}</small>
              </span>
              <p v-if="r.item.text">{{ r.item.text ?? '' }}</p>
            </div>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>
