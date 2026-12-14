import { defineComponent, el, text, each, when } from '../spec.mjs'

const mark = (v) => el('span', { 'data-slot': 'features-compare-mark', ':data-yes': `${v}.yes ? '' : undefined`, ':data-no': `${v}.no ? '' : undefined`, role: 'img', ':aria-label': `${v}.label` }, [text(`${v}.text`)])

export default defineComponent({
  name: 'FeaturesCompare',
  slug: 'features-compare',
  block: 'Features',
  description: 'You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.',
  controller: { create: 'createFeaturesCompare', from: '@uispace/core/blocks/features-compare', types: ['CompareRow'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'us', type: 'string', sync: 'setUs', optional: true },
    { name: 'them', type: 'string', sync: 'setThem', optional: true },
    { name: 'rows', type: 'CompareRow[]', sync: 'setRows' },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Show only the rows that differ, or every row again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'features-compare', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    el('div', { 'data-slot': 'features-compare-card' }, [
      el('div', { 'data-slot': 'features-compare-bar' }, [
        el('label', { 'data-slot': 'features-compare-switch' }, [
          el('button', { type: 'button', role: 'switch', 'aria-label': 'Only differences', ':aria-checked': "state.diff ? 'true' : 'false'", '@click': 'controller.toggle()' }, [el('i')]),
          'Only differences',
        ]),
      ]),
      el('div', { 'data-slot': 'features-compare-head' }, [
        el('span', {}, ['Feature']),
        el('b', { 'data-slot': 'features-compare-us' }, [text('state.us')]),
        el('b', {}, [text('state.them')]),
      ]),
      el('ul', {}, [
        each('r', 'state.rows', 'r.id', el('li', { 'data-slot': 'features-compare-row', '--i': 'r.i' }, [el('span', {}, [text('r.label')]), mark('r.us'), mark('r.them')])),
      ]),
      when('state.hidden', el('p', { 'data-slot': 'features-compare-note' }, [text('state.hidden'), ' rows are the same for both.'])),
    ]),
  ]),
  demo: { imports: ['compareFeatures'], props: { heading: "'Why teams switch'", subheading: "'The same components, minus the glue code.'", us: "'uispace'", them: "'A typical kit'", rows: 'compareFeatures' } },
})
