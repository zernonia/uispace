import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesSteps',
  slug: 'features-steps',
  block: 'Features',
  description: 'How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.',
  controller: { create: 'createFeaturesSteps', from: '@uispace/core/blocks/features-steps', types: ['Step'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Step[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'features-steps', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", '--count': 'state.count' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('ol', { 'data-slot': 'features-steps-list' }, [
      each('s', 'state.items', 's.id', el('li', { 'data-slot': 'features-steps-item', '--i': 's.index' }, [
        el('span', { 'data-slot': 'features-steps-number', 'aria-hidden': 'true' }, [text('s.number')]),
        el('h3', {}, [text('s.title')]),
        el('p', {}, [text('s.text')]),
      ])),
    ]),
  ]),
  demo: { imports: ['howSteps'], props: { title: "'From install to shipped in three steps'", subtitle: "'No config files, no build plugins.'", items: 'howSteps' } },
})
