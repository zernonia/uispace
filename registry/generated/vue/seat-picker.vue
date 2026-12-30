<script setup lang="ts">
// Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSeatPicker, type SeatRow, type SeatKind, type SeatPick } from '@uispace/core/blocks/seat-picker'
import NumberTicker from './number-ticker.vue'

const props = defineProps<{ heading?: string; subheading?: string; rows: SeatRow[]; kinds: SeatKind[]; taken?: string[]; picked?: string[]; max?: number; curve?: number; currency?: string; stage?: string; bestLabel?: string; emptyLabel?: string; takenLabel?: string; totalLabel?: string; cta?: string }>()
const emit = defineEmits<{ change: [event: SeatPick]; book: [event: SeatPick] }>()

const controller = createSeatPicker({
  heading: props.heading,
  subheading: props.subheading,
  rows: props.rows,
  kinds: props.kinds,
  taken: props.taken,
  picked: props.picked,
  max: props.max,
  curve: props.curve,
  currency: props.currency,
  stage: props.stage,
  bestLabel: props.bestLabel,
  emptyLabel: props.emptyLabel,
  takenLabel: props.takenLabel,
  totalLabel: props.totalLabel,
  cta: props.cta,
  onChange: (event) => emit('change', event),
  onBook: (event) => emit('book', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.rows, (value) => controller.setRows(value))
watch(() => props.kinds, (value) => controller.setKinds(value))
watch(() => props.taken, (value) => controller.setTaken(value))
watch(() => props.picked, (value) => controller.setPicked(value))
watch(() => props.max, (value) => controller.setMax(value))
watch(() => props.curve, (value) => controller.setCurve(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.stage, (value) => controller.setStage(value))
watch(() => props.bestLabel, (value) => controller.setBestLabel(value))
watch(() => props.emptyLabel, (value) => controller.setEmptyLabel(value))
watch(() => props.takenLabel, (value) => controller.setTakenLabel(value))
watch(() => props.totalLabel, (value) => controller.setTotalLabel(value))
watch(() => props.cta, (value) => controller.setCta(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'seat-picker', controller: controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="seat-picker" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="seat-picker-card">
      <div data-slot="seat-picker-hall">
        <p data-slot="seat-picker-stage">{{ state.stage }}</p>
        <div data-slot="seat-picker-room" role="group" aria-label="Seats" :style="{ '--ratio': state.ratio, '--cell': state.cell }">
          <button v-for="s in state.seats" :key="s.id" type="button" data-slot="seat-picker-seat" :data-id="s.id" :aria-label="s.aria" :aria-pressed="s.on ? 'true' : 'false'" :aria-disabled="s.taken ? 'true' : undefined" :tabindex="s.tab" @click="controller.pick(s.id)" :style="{ '--x': s.x, '--y': s.y, '--turn': s.turn, '--c': s.color, '--late': s.late }">
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.800 6.300 2.200 2.200 4.200-4.700"></path></svg>
          </button>
          <div v-if="state.tip" data-slot="seat-picker-tip" aria-hidden="true" :style="{ '--x': state.tip?.x, '--y': state.tip?.y, '--c': state.tip?.color }">
            <small>{{ state.tip?.seat }}</small>
            <b>{{ state.tip?.price }}</b>
            <small>{{ state.tip?.kind }}</small>
          </div>
        </div>
        <ul data-slot="seat-picker-key">
          <li v-for="k in state.kinds" :key="k.id" :style="{ '--c': k.color }">
            <i aria-hidden="true"></i>
            <span>{{ k.label }}</span>
            <b>{{ k.price }}</b>
          </li>
          <li data-taken="">
            <i aria-hidden="true"></i>
            <span>{{ state.takenLabel }}</span>
          </li>
        </ul>
      </div>
      <aside data-slot="seat-picker-side">
        <div data-slot="seat-picker-best" role="group" :aria-label="state.bestLabel">
          <span>{{ state.bestLabel }}</span>
          <button v-for="c in state.counts" :key="c.n" type="button" data-slot="seat-picker-count" :aria-label="state.bestLabel + ' ' + c.n" @click="controller.best(c.n)">{{ c.n }}</button>
        </div>
        <template v-if="state.none">
          <p data-slot="seat-picker-empty">{{ state.emptyLabel }}</p>
        </template>
        <template v-else>
          <ul data-slot="seat-picker-list">
            <li v-for="t in state.chosen" :key="t.id" :style="{ '--c': t.color }">
              <i aria-hidden="true"></i>
              <span>{{ t.label }}</span>
              <b>{{ t.price }}</b>
              <button type="button" :aria-label="t.drop" @click="controller.pick(t.id)">
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6"></path><path d="m9 3-6 6"></path></svg>
              </button>
            </li>
          </ul>
        </template>
        <p data-slot="seat-picker-total">
          <small>{{ state.totalLabel }}</small>
          <NumberTicker :value="state.total" :format="state.format" />
        </p>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Book these seats." :disabled="state.none" @click="controller.book()">{{ state.cta }}</button>
        <span data-slot="sr-only" role="status">{{ state.said }}</span>
      </aside>
    </div>
  </section>
</template>
