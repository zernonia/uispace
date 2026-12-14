import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroCentered',
  slug: 'hero-centered',
  block: 'Hero',
  description: 'A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.',
  controller: { create: 'createHeroCentered', from: '@uispace/core/blocks/hero-centered', types: ['HeroAction'] },
  props: [
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
  ],
  events: [{ name: 'action', type: 'HeroAction', option: 'onAction' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-centered', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-centered-inner' }, [
      when('state.badge', el('span', { 'data-slot': 'hero-centered-badge' }, [el('i', {}, ['New']), text('state.badge')])),
      el('h1', { 'data-slot': 'hero-centered-title', ':aria-label': 'state.title' }, [
        each('w', 'state.words', 'w.id', el('span', { 'aria-hidden': 'true', '--i': 'w.index' }, [text('w.word')])),
      ]),
      when('state.subtitle', el('p', { 'data-slot': 'hero-centered-subtitle' }, [text('state.subtitle')])),
      el('div', { 'data-slot': 'hero-centered-actions' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
        when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
      ]),
    ]),
  ]),
  demo: { props: { badge: "'Page templates are here'", title: "'Motion that feels native, in every framework'", subtitle: "'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'", primary: "'Browse components'", secondary: "'Read the docs'" }, events: { action: '`Clicked ${e.action}`' } },
})
