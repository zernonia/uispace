<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTour, type TourStep } from '@uispace/core/tour'
import { provideTourContext } from './tour-context'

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
provideTourContext({ controller, state })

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
    </div>
  </div>
</template>
