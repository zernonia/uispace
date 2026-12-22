import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AngleSlider from '../angle-slider/angle-slider.spec.mjs'
import ToggleGroup from '../toggle-group/toggle-group.spec.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'

export default defineComponent({
  name: 'PricingDial',
  slug: 'pricing-dial',
  block: 'Pricing',
  description: 'Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.',
  controller: { create: 'createPricingDial', from: '@uispace/core/blocks/pricing-dial', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'perSeat', type: 'number', sync: 'setPerSeat' },
    { name: 'maxSeats', type: 'number', sync: 'setMaxSeats', optional: true },
    { name: 'discount', type: 'number', sync: 'setDiscount', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [
    { name: 'change', type: '{ seats: number; yearly: boolean; total: number }', option: 'onChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      billing: 'Switch billing: pass ["monthly"] or ["yearly"].',
    },
  },
  mount: 'root',
  template: section('pricing-dial', [
    head(),
    el('div', { 'data-slot': 'pricing-dial-card' }, [
      el('div', { 'data-slot': 'pricing-dial-knob' }, [use(AngleSlider, { ':value': 'state.angle', ':step': '6', '@valueChange': 'controller.dial($event.value)' }), el('b', { 'aria-live': 'polite' }, [text('state.seatText')])]),
      el('div', { 'data-slot': 'pricing-dial-price' }, [
        use(ToggleGroup, { ':items': 'state.billing', ':value': 'state.billingValue', '@valueChange': 'controller.billing($event.value)' }),
        el('p', {}, [use(NumberTicker, { ':value': 'state.total', ':format': 'state.format' }), el('small', {}, ['/month'])]),
        el('small', {}, [text('state.per')]),
        el('small', { 'data-slot': 'pricing-dial-save' }, [text('state.saving')]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid' }, ['Start free trial']),
      ]),
    ]),
  ]),
  demo: { props: { heading: "'Pay for the seats you use'", subheading: "'Turn the dial.'", perSeat: '12' }, events: { change: '`${e.seats} seats, ${e.total}`' } },
})
