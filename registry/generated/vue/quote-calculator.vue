<script setup lang="ts">
// Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
// A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createQuoteCalculator, type QuoteField, type QuoteResult } from '@uispace/core/blocks/quote-calculator'
import NumberTicker from './number-ticker.vue'
import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading?: string; subheading?: string; fields: QuoteField[]; base?: number; baseLabel?: string; currency?: string; totalLabel?: string; note?: string; cta?: string }>()
const emit = defineEmits<{ change: [event: QuoteResult]; send: [event: QuoteResult] }>()

const controller = createQuoteCalculator({
  heading: props.heading,
  subheading: props.subheading,
  fields: props.fields,
  base: props.base,
  baseLabel: props.baseLabel,
  currency: props.currency,
  totalLabel: props.totalLabel,
  note: props.note,
  cta: props.cta,
  onChange: (event) => emit('change', event),
  onSend: (event) => emit('send', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.fields, (value) => controller.setFields(value))
watch(() => props.base, (value) => controller.setBase(value))
watch(() => props.baseLabel, (value) => controller.setBaseLabel(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
watch(() => props.totalLabel, (value) => controller.setTotalLabel(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.cta, (value) => controller.setCta(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'quote-calculator', controller: controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="quote-calculator" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="quote-calculator-card">
      <div data-slot="quote-calculator-form">
        <div v-for="f in state.fields" :key="f.id" data-slot="quote-calculator-field" :style="{ '--c': f.color }">
          <div v-if="f.range" data-slot="quote-calculator-slide">
            <p><b>{{ f.label }}</b><output>{{ f.said }}</output></p>
            <input type="range" data-slot="quote-calculator-range" :data-id="f.id" :min="f.min" :max="f.max" :step="f.step" :value="f.number" :aria-label="f.label" :aria-valuetext="f.said" :style="{ '--fill': f.fill }" />
          </div>
          <div v-if="f.choice" data-slot="quote-calculator-choice">
            <p><b>{{ f.label }}</b></p>
            <RadioGroup data-part="quote-calculator-options" data-variant="tiles" :aria-label="f.label" :value="f.pick" @value-change="($value: any) => controller.answer(f.id, $value)">
              <Radio v-for="o in f.options" :key="o.value" :value="o.value">
                <b>{{ o.label }}</b>
                <small>{{ o.note }}</small>
                <span>{{ o.price }}</span>
              </Radio>
            </RadioGroup>
          </div>
          <button v-if="f.extra" type="button" data-slot="quote-calculator-extra" role="switch" :aria-checked="f.on ? 'true' : 'false'" @click="controller.flip(f.id)">
            <span><b>{{ f.label }}</b><small>{{ f.note }}</small></span>
            <em>{{ f.price }}</em>
            <i aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <aside data-slot="quote-calculator-sum">
        <small>{{ state.totalLabel }}</small>
        <p data-slot="quote-calculator-total">
          <NumberTicker :value="state.total" :format="state.format" />
        </p>
        <div data-slot="quote-calculator-bar" aria-hidden="true">
          <i v-for="p in state.parts" :key="p.id" :style="{ '--c': p.color, '--w': p.share }"></i>
        </div>
        <ul data-slot="quote-calculator-lines">
          <li v-for="l in state.lines" :key="l.id" :style="{ '--c': l.color }">
            <i aria-hidden="true"></i>
            <span>{{ l.label }}</span>
            <b>{{ l.money }}</b>
          </li>
        </ul>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send this quote request." @click="controller.send()">{{ state.cta }}</button>
        <small v-if="state.note" data-slot="quote-calculator-note">{{ state.note }}</small>
      </aside>
    </div>
  </section>
</template>
