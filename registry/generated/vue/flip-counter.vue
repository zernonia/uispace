<script setup lang="ts">
// Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
// A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'

const props = defineProps<{ value?: number; from?: number; to?: number; since?: number; offset?: number; digits?: number; decimals?: number; leading?: string; trailing?: string; separator?: string; duration?: number; units?: FlipUnits; label?: string }>()
const emit = defineEmits<{ done: [event: { value: number }] }>()

const controller = createFlipCounter({
  value: props.value,
  from: props.from,
  to: props.to,
  since: props.since,
  offset: props.offset,
  digits: props.digits,
  decimals: props.decimals,
  leading: props.leading,
  trailing: props.trailing,
  separator: props.separator,
  duration: props.duration,
  units: props.units,
  label: props.label,
  onDone: (event) => emit('done', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.since, (value) => controller.setSince(value))
watch(() => props.offset, (value) => controller.setOffset(value))
watch(() => props.digits, (value) => controller.setDigits(value))
watch(() => props.decimals, (value) => controller.setDecimals(value))
watch(() => props.leading, (value) => controller.setLeading(value))
watch(() => props.trailing, (value) => controller.setTrailing(value))
watch(() => props.separator, (value) => controller.setSeparator(value))
watch(() => props.duration, (value) => controller.setDuration(value))
watch(() => props.units, (value) => controller.setUnits(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flip-counter', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="flip-counter" data-us="" ref="root" :role="state.timer ? 'timer' : undefined" :data-timer="state.timer ? '' : undefined">
    <span data-slot="sr-only">{{ state.said }}</span>
    <span v-if="state.leading" data-slot="flip-counter-affix" aria-hidden="true">{{ state.leading }}</span>
    <span v-for="g in state.groups" :key="g.key" data-slot="flip-counter-group" aria-hidden="true">
      <span data-slot="flip-counter-cells">
        <span v-for="c in g.cells" :key="c.key" data-slot="flip-counter-place" :data-idle="c.idle ? '' : undefined" :data-digit="c.digit ? '' : undefined">
          <span v-if="c.digit" data-slot="flip-counter-cell" :data-cell="c.id">
            <span data-slot="flip-counter-top" :data-char="c.first"></span>
            <span data-slot="flip-counter-bottom" :data-char="c.first"></span>
            <span data-slot="flip-counter-leaf">
              <span data-slot="flip-counter-front"></span>
              <span data-slot="flip-counter-back"></span>
            </span>
            <span data-slot="flip-counter-leaf">
              <span data-slot="flip-counter-front"></span>
              <span data-slot="flip-counter-back"></span>
            </span>
            <span data-slot="flip-counter-leaf">
              <span data-slot="flip-counter-front"></span>
              <span data-slot="flip-counter-back"></span>
            </span>
          </span>
          <span v-if="!c.digit" data-slot="flip-counter-sign">{{ c.char }}</span>
        </span>
      </span>
      <small v-if="g.label" data-slot="flip-counter-label">{{ g.label }}</small>
    </span>
    <span v-if="state.trailing" data-slot="flip-counter-affix" aria-hidden="true">{{ state.trailing }}</span>
  </div>
</template>
