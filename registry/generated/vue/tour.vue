<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTour, type TourStep } from '@uispace/core/tour'

const props = defineProps<{ steps: TourStep[] }>()
const emit = defineEmits<{ finish: [event: { completed: boolean }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createTour({
  steps: props.steps,
  onFinish: (event) => emit('finish', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.steps, (value) => controller.setSteps(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="tour" data-us="" ref="root" :data-open="state.open ? '' : undefined">
    <div data-slot="tour-stage">
      <slot>

      </slot>
      <template v-if="state.open">
        <div data-slot="tour-layer">
          <div data-slot="tour-spotlight" aria-hidden="true"></div>
          <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" :aria-label="state.step?.title ?? 'Tour'">
            <div data-slot="tour-count">{{ state.number }} of {{ state.count }}</div>
            <div data-slot="tour-title">{{ state.step?.title ?? '' }}</div>
            <p data-slot="tour-body">{{ state.step?.body ?? '' }}</p>
            <div data-slot="tour-actions">
              <button type="button" data-slot="tour-skip" @click="controller.close()">Skip</button>
              <button v-if="!state.first" type="button" data-slot="tour-back" @click="controller.back()">Back</button>
              <button type="button" data-slot="tour-next" @click="controller.next()">{{ state.last ? 'Done' : 'Next' }}</button>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <button type="button" data-slot="tour-start" @click="controller.start()">Take the tour</button>
      </template>
    </div>
  </div>
</template>
