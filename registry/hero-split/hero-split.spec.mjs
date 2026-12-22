import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroSplit',
  slug: 'hero-split',
  block: 'Hero',
  description: 'A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.',
  controller: { create: 'createHeroSplit', from: '@uispace/core/blocks/hero-split', types: [] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'points', type: 'string[]', sync: 'setPoints', optional: true },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
    // A picture in place of the drawn cards.
    { name: 'image', type: 'string', sync: 'setImage', optional: true },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
  ],
  events: [{ name: 'action', type: "{ action: 'primary' }", option: 'onAction' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow the call to action.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-split', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-split-layout' }, [
    el('div', { 'data-slot': 'hero-split-copy' }, [
      el('h1', { 'data-slot': 'hero-split-title' }, [text('state.title')]),
      el('p', { 'data-slot': 'hero-split-subtitle' }, [text('state.subtitle')]),
      el('ul', { 'data-slot': 'hero-split-points' }, [
        each('p', 'state.points', 'p.id', el('li', { '--i': 'p.index' }, [text('p.text')])),
      ]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': 'controller.act()' }, [text('state.cta')]),
    ]),
    when('state.image', el('img', { 'data-slot': 'hero-split-image', ':src': 'state.image', ':alt': 'state.alt', draggable: 'false', decoding: 'async' }), el('div', { 'data-slot': 'hero-split-art', 'aria-hidden': 'true' }, [
      el('div', { 'data-slot': 'hero-split-stack' }, [
        el('div', { 'data-slot': 'hero-split-card', 'data-layer': 'back' }),
        el('div', { 'data-slot': 'hero-split-card', 'data-layer': 'mid' }, [el('i'), el('i'), el('i')]),
        el('div', { 'data-slot': 'hero-split-card', 'data-layer': 'front' }, [
          el('b', {}, ['Revenue']), el('strong', {}, ['$48,210']), el('span', { 'data-slot': 'hero-split-spark' }),
        ]),
      ]),
    ])),
    ]),
  ]),
  demo: { imports: ['heroPoints', 'splitPhoto'], props: { title: "'Ship the interface your product deserves'", subtitle: "'Copy a block, keep the motion. Every piece works in six frameworks.'", points: 'heroPoints', cta: "'Start building'", image: 'splitPhoto', alt: "'A bright studio with desks behind glass'" }, events: { action: "'Started'" } },
})
