import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroSearch',
  slug: 'hero-search',
  block: 'Hero',
  description: 'A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.',
  controller: { create: 'createHeroSearch', from: '@uispace/core/blocks/hero-search', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'examples', type: 'string[]', sync: 'setExamples', optional: true },
    { name: 'popular', type: 'string[]', sync: 'setPopular', optional: true },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [{ name: 'search', type: '{ query: string }', option: 'onSearch' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Search for something: pass the query.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-search', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('h1', {}, [text('state.heading')]),
    el('p', { 'data-slot': 'hero-search-sub' }, [text('state.subheading')]),
    el('form', { 'data-slot': 'hero-search-form', role: 'search' }, [
      el('span', { 'data-slot': 'hero-search-icon', 'aria-hidden': 'true' }),
      el('input', { type: 'search', name: 'q', 'aria-label': 'Search', ':placeholder': 'state.hint', autocomplete: 'off' }),
      el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, [text('state.button')]),
    ]),
    el('div', { 'data-slot': 'hero-search-popular' }, [
      el('span', {}, ['Popular:']),
      each('p', 'state.popular', 'p.id', el('button', { type: 'button', '--i': 'p.i', '@click': 'controller.pick(p.q)' }, [text('p.q')])),
    ]),
    el('p', { 'data-slot': 'hero-search-result', 'aria-live': 'polite' }, [when('state.searched', el('span', {}, ['Searching for “', text('state.searched'), '”…']))]),
  ]),
  demo: { props: { heading: "'Find the component you’re picturing'", subheading: "'Search 240 motion-first components, blocks and templates by what they do, not what they’re called.'", examples: "['a card that flips on hover', 'pricing with a yearly toggle', 'a sheet you can fling away', 'confetti on success']", popular: "['Pricing', 'Hero', 'Dashboard', 'Charts', 'Login']" }, events: { search: '`Searched “${e.query}”`' } },
})
