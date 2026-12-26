import { defineComponent, el, text, each, when, use, prim } from '../spec.mjs'
import { section, head } from '../_block-parts.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'

export default defineComponent({
  name: 'QuoteCalculator',
  slug: 'quote-calculator',
  block: 'Pricing',
  description: 'A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.',
  controller: { create: 'createQuoteCalculator', from: '@uispace/core/blocks/quote-calculator', types: ['QuoteField', 'QuoteResult'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'fields', type: 'QuoteField[]', sync: 'setFields' },
    { name: 'base', type: 'number', sync: 'setBase', optional: true },
    { name: 'baseLabel', type: 'string', sync: 'setBaseLabel', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'totalLabel', type: 'string', sync: 'setTotalLabel', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
  ],
  events: [{ name: 'change', type: 'QuoteResult', option: 'onChange' }, { name: 'send', type: 'QuoteResult', option: 'onSend' }],
  slots: [],
  agent: { actions: { answer: 'Answer one question: pass its id and a number, an option’s value, or true or false.', send: 'Send the quote.' }, confirm: { send: 'Send this quote request.' } },
  mount: 'root',
  template: section('quote-calculator', [
    head(),
    el('div', { 'data-slot': 'quote-calculator-card' }, [
      el('div', { 'data-slot': 'quote-calculator-form' }, [
        each('f', 'state.fields', 'f.id', el('div', { 'data-slot': 'quote-calculator-field', '--c': 'f.color' }, [
          when('f.range', el('div', { 'data-slot': 'quote-calculator-slide' }, [
            el('p', {}, [el('b', {}, [text('f.label')]), el('output', {}, [text('f.said')])]),
            el('input', { type: 'range', 'data-slot': 'quote-calculator-range', ':data-id': 'f.id', ':min': 'f.min', ':max': 'f.max', ':step': 'f.step', ':value': 'f.number', ':aria-label': 'f.label', ':aria-valuetext': 'f.said', '--fill': 'f.fill' }),
          ])),
          when('f.choice', el('div', { 'data-slot': 'quote-calculator-choice' }, [
            el('p', {}, [el('b', {}, [text('f.label')])]),
            prim('RadioGroup', { 'data-part': 'quote-calculator-options', 'data-variant': 'tiles', ':value': 'f.pick', '@valueChange': 'controller.answer(f.id, $value)', ':aria-label': 'f.label' }, [
              each('o', 'f.options', 'o.value', prim('Radio', { ':value': 'o.value' }, [el('b', {}, [text('o.label')]), el('small', {}, [text('o.note')]), el('span', {}, [text('o.price')])])),
            ]),
          ])),
          when('f.extra', el('button', { type: 'button', 'data-slot': 'quote-calculator-extra', role: 'switch', ':aria-checked': "f.on ? 'true' : 'false'", '@click': 'controller.flip(f.id)' }, [
            el('span', {}, [el('b', {}, [text('f.label')]), el('small', {}, [text('f.note')])]), el('em', {}, [text('f.price')]), el('i', { 'aria-hidden': 'true' }),
          ])),
        ])),
      ]),
      el('aside', { 'data-slot': 'quote-calculator-sum' }, [
        el('small', {}, [text('state.totalLabel')]),
        el('p', { 'data-slot': 'quote-calculator-total' }, [use(NumberTicker, { ':value': 'state.total', ':format': 'state.format' })]),
        el('div', { 'data-slot': 'quote-calculator-bar', 'aria-hidden': 'true' }, [each('p', 'state.parts', 'p.id', el('i', { '--c': 'p.color', '--w': 'p.share' }))]),
        el('ul', { 'data-slot': 'quote-calculator-lines' }, [each('l', 'state.lines', 'l.id', el('li', { '--c': 'l.color' }, [el('i', { 'aria-hidden': 'true' }), el('span', {}, [text('l.label')]), el('b', {}, [text('l.money')])]))]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.send()' }, [text('state.cta')]),
        when('state.note', el('small', { 'data-slot': 'quote-calculator-note' }, [text('state.note')])),
      ]),
    ]),
  ]),
  demo: {
    imports: ['movingDay'],
    props: { heading: "'What will the move cost?'", subheading: "'Three questions and you know. The price we show is the price you pay.'", fields: 'movingDay', base: '120', baseLabel: "'Two movers, one van'", currency: "'EUR'", totalLabel: "'Moving day, all in'", note: "'Free to change until the day before.'", cta: "'Book this move'" },
    events: { change: '`€${e.total}`', send: '`Booked for €${e.total}`' },
  },
})
