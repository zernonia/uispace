import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesScroll',
  slug: 'features-scroll',
  block: 'Features',
  description: 'Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.',
  controller: { create: 'createFeaturesScroll', from: '@uispace/core/blocks/features-scroll', types: ['ScrollFeature'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'ScrollFeature[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      show: 'Show one step in the sticky panel by its index.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'features-scroll', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    el('div', { 'data-slot': 'features-scroll-body' }, [
      el('ol', { 'data-slot': 'features-scroll-steps' }, [
        each('it', 'state.items', 'it.id', el('li', { 'data-slot': 'features-scroll-step', ':data-index': 'it.i', ':data-active': "it.on ? '' : undefined" }, [
          el('button', { type: 'button', ':aria-current': "it.on ? 'step' : undefined", '@click': 'controller.show(it.i)' }, [el('span', {}, [text('it.n')]), el('b', {}, [text('it.title')])]),
          el('p', {}, [text('it.text')]),
        ])),
      ]),
      el('div', { 'data-slot': 'features-scroll-sticky' }, [
        el('div', { 'data-slot': 'features-scroll-panel', 'aria-hidden': 'true' }, [
          each('it', 'state.items', 'it.id', el('div', { 'data-slot': 'features-scroll-scene', '--hue': 'it.hue', ':data-active': "it.on ? '' : undefined" }, [
            el('i'), el('i'), el('i'),
            when('it.stat', el('b', {}, [text('it.stat')])),
            el('span', {}, [text('it.title')]),
          ])),
          el('span', { 'data-slot': 'features-scroll-progress', '--p': 'state.progress' }),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['scrollFeatures'], props: { heading: "'From sketch to shipped in one afternoon'", subheading: "'Scroll through how a component goes from an idea to six frameworks.'", items: 'scrollFeatures' } },
})
