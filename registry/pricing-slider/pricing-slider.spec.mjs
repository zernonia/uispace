import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'PricingSlider',
  slug: 'pricing-slider',
  block: 'Pricing',
  description: 'Usage-based pricing: drag the slider to your volume and the price counts to match.',
  controller: { create: 'createPricingSlider', from: '@uispace/core/blocks/pricing-slider', types: ['PriceStop'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // What is counted, e.g. "monthly active users".
    { name: 'unit', type: 'string', sync: 'setUnit' },
    // The volumes the slider stops at, each with its monthly price.
    { name: 'stops', type: 'PriceStop[]', sync: 'setStops' },
    { name: 'index', type: 'number', sync: 'setIndex', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
    { name: 'features', type: 'string[]', sync: 'setFeatures', optional: true },
  ],
  events: [{ name: 'select', type: '{ value: number; price: number }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      choose: 'Choose the plan at the volume on the slider.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'pricing-slider', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'pricing-slider-card' }, [
      el('div', { 'data-slot': 'pricing-slider-top' }, [
        el('p', { 'data-slot': 'pricing-slider-amount' }, [el('strong', {}, [text('state.amount')]), el('span', {}, [text('state.unit')])]),
        el('p', { 'data-slot': 'pricing-slider-price', 'aria-live': 'polite' }, [el('strong', {}, [text('state.price')]), el('span', {}, ['/ month'])]),
      ]),
      el('input', { type: 'range', 'data-slot': 'pricing-slider-range', min: '0', ':max': 'state.max', step: '1', ':aria-label': 'state.unit', ':aria-valuetext': 'state.valueText', '--fill': 'state.fill' }),
      el('div', { 'data-slot': 'pricing-slider-ticks', 'aria-hidden': 'true' }, [each('t', 'state.ticks', 't.id', el('span', { ':data-on': "t.on ? '' : undefined" }, [text('t.label')]))]),
      el('ul', { 'data-slot': 'pricing-slider-features' }, [each('f', 'state.features', 'f.id', el('li', {}, [text('f.text')]))]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.choose()' }, [text('state.cta')]),
    ]),
  ]),
  demo: { imports: ['priceStops', 'sliderFeatures'], props: { title: "'Pay for what you use'", subtitle: "'Every feature on every plan. The price follows your traffic.'", unit: "'monthly active users'", stops: 'priceStops', index: '2', features: 'sliderFeatures' }, events: { select: '`Chose ${e.value} for ${e.price}`' } },
})
