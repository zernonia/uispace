import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesTabs',
  slug: 'features-tabs',
  block: 'Features',
  description: 'Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.',
  controller: { create: 'createFeaturesTabs', from: '@uispace/core/blocks/features-tabs', types: ['FeatureTab'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'FeatureTab[]', sync: 'setItems' },
    // Milliseconds before moving to the next tab.
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Show one tab: pass its id. This stops the rotation.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'features-tabs', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-paused': "state.paused ? '' : undefined", ':data-auto': "state.auto ? '' : undefined", '--duration': 'state.duration' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'features-tabs-layout' }, [
      el('div', { 'data-slot': 'features-tabs-list', role: 'tablist', 'aria-label': 'Features', 'aria-orientation': 'vertical' }, [
        each('t', 'state.items', 't.id', el('button', { type: 'button', role: 'tab', 'data-slot': 'features-tabs-tab', ':data-id': 't.id', ':aria-selected': "t.active ? 'true' : 'false'", ':tabindex': 't.active ? 0 : -1', '@click': 'controller.select(t.id)' }, [
          el('span', { 'data-slot': 'features-tabs-icon', 'aria-hidden': 'true' }, [text('t.icon')]),
          el('span', { 'data-slot': 'features-tabs-copy' }, [el('strong', {}, [text('t.title')]), el('span', {}, [text('t.text')])]),
          el('i', { 'data-slot': 'features-tabs-progress', 'aria-hidden': 'true' }),
        ])),
      ]),
      el('div', { 'data-slot': 'features-tabs-stage' }, [
        each('t', 'state.items', 't.id', el('div', { role: 'tabpanel', 'data-slot': 'features-tabs-panel', ':data-active': "t.active ? '' : undefined", ':aria-label': 't.title', tabindex: '0' }, [
          when('t.image', el('img', { 'data-slot': 'features-tabs-image', ':src': 't.image', alt: '', draggable: 'false', decoding: 'async' }), el('div', { 'data-slot': 'features-tabs-art', 'aria-hidden': 'true' }, [el('span', {}, [text('t.icon')]), el('i'), el('i'), el('i')])),
          el('h3', {}, [text('t.title')]),
          el('ul', {}, [each('p', 't.points', 'p.id', el('li', {}, [text('p.text')]))]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['featureTabs'], props: { title: "'One library, every surface'", subtitle: "'Pick a tab or let it play.'", items: 'featureTabs' } },
})
