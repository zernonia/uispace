<script setup lang="ts">
// Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
import { nextTick, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'

const props = defineProps<{ items: ExpandingItem[]; label?: string }>()
const emit = defineEmits<{ openChange: [event: { item: ExpandingItem; open: boolean }] }>()
defineSlots<{ detail?(props: { item: ExpandingItem }): unknown }>()

const controller = createExpandingCard({
  items: props.items,
  label: props.label,
  onOpenChange: (event) => emit('openChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'expanding-card', controller: controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
  controller.mount(root.value!, () => nextTick())
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="expanding-card" role="group" data-us="" ref="root" :aria-label="state.label">
    <button v-for="x in state.items" :key="x.id" type="button" data-slot="expanding-card-tile" aria-haspopup="dialog" :data-id="x.id" @click="controller.open(x.id)" :style="{ '--tint': x.color ?? '' }">
      <img alt="" draggable="false" decoding="async" :src="x.image" />
      <span data-slot="expanding-card-words">
        <small v-if="x.eyebrow">{{ x.eyebrow ?? '' }}</small>
        <b>{{ x.title }}</b>
        <span v-if="x.text">{{ x.text ?? '' }}</span>
      </span>
    </button>
    <div v-if="state.isOpen && state.current" data-slot="expanding-card-overlay" role="dialog" aria-modal="true" :aria-label="state.current?.title ?? ''">
      <div data-slot="expanding-card-backdrop" aria-hidden="true" @click="controller.close()"></div>
      <article data-slot="expanding-card-open">
        <div data-slot="expanding-card-hero" :style="{ '--tint': state.current?.color ?? '' }">
          <img draggable="false" :src="state.current?.image ?? ''" :alt="state.current?.alt ?? ''" />
          <span data-slot="expanding-card-words">
            <small v-if="state.current!.eyebrow">{{ state.current!.eyebrow ?? '' }}</small>
            <b>{{ state.current!.title }}</b>
            <span v-if="state.current!.text">{{ state.current!.text ?? '' }}</span>
          </span>
        </div>
        <div data-slot="expanding-card-more">
          <slot name="detail" :item="state.current!">
            <p v-for="line in (state.current?.body ?? [])" :key="line">{{ line }}</p>
          </slot>
        </div>
        <button type="button" data-slot="expanding-card-close" aria-label="Close" @click="controller.close()">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
        </button>
      </article>
    </div>
  </div>
</template>
