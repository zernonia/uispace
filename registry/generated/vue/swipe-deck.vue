<script setup lang="ts">
// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uispace/core/swipe-deck'

const props = defineProps<{ items: SwipeDeckItem[] }>()
const emit = defineEmits<{ swipe: [event: SwipeDeckSwipe]; undo: [event: SwipeDeckSwipe] }>()
defineSlots<{ card?(props: { item: SwipeDeckItem }): unknown; empty?(props: {  }): unknown }>()

const controller = createSwipeDeck({
  items: props.items,
  onSwipe: (event) => emit('swipe', event),
  onUndo: (event) => emit('undo', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const stack = useTemplateRef<HTMLElement>('stack')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(stack.value!, Symbol.for('uispace'), { name: 'swipe-deck', controller: controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
  controller.mount(stack.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="swipe-deck" data-us="">
    <div data-slot="swipe-deck-stack" ref="stack">
      <article v-for="item in state.cards" :key="item.id" data-slot="swipe-deck-card" data-card="" :data-id="item.id" :style="{ '--swipe-deck-card-color': item.color }">
        <img v-if="item.image" data-slot="swipe-deck-card-image" alt="" draggable="false" decoding="async" :src="item.image" />
        <slot name="card" :item="item">
          <h3 data-slot="swipe-deck-card-title">{{ item.title }}</h3>
          <p data-slot="swipe-deck-card-subtitle">{{ item.subtitle }}</p>
        </slot>
      </article>
      <p v-if="state.cards.length === 0" data-slot="swipe-deck-empty">
        <slot name="empty">
          That’s every card.
        </slot>
      </p>
    </div>
    <div data-slot="swipe-deck-actions">
      <button type="button" data-slot="button" :disabled="state.cards.length === 0" @click="controller.fling(-1)">Nope</button>
      <button type="button" data-slot="button" data-variant="ghost" :disabled="!state.canUndo" @click="controller.undo()">Undo</button>
      <button type="button" data-slot="button" data-variant="solid" :disabled="state.cards.length === 0" @click="controller.fling(1)">Like</button>
    </div>
  </div>
</template>
