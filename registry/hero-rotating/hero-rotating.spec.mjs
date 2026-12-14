import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroRotating',
  slug: 'hero-rotating',
  block: 'Hero',
  description: 'A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.',
  controller: { create: 'createHeroRotating', from: '@uispace/core/blocks/hero-rotating', types: [] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    // The words that take turns at the end of the headline.
    { name: 'words', type: 'string[]', sync: 'setWords' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    // Milliseconds each word stays.
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [{ name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-rotating', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-rotating-layout' }, [
      el('h1', {}, [
        el('span', { 'aria-hidden': 'true' }, [
          text('state.title'),
          ' ',
          el('span', { 'data-slot': 'hero-rotating-words' }, [
            each('w', 'state.words', 'w.id', el('span', { 'data-slot': 'hero-rotating-word', ':data-active': "w.active ? '' : undefined", ':data-leaving': "w.leaving ? '' : undefined" }, [text('w.text')])),
          ]),
        ]),
        el('span', { 'data-slot': 'sr-only' }, [text("state.title + ' ' + state.current")]),
      ]),
      el('p', {}, [text('state.subtitle')]),
      el('div', { 'data-slot': 'hero-rotating-actions' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': "controller.act('primary')" }, [text('state.primary')]),
        when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
      ]),
    ]),
  ]),
  demo: { imports: ['heroWords'], props: { title: "'Build interfaces that'", words: 'heroWords', subtitle: "'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'", secondary: "'Read the docs'" }, events: { action: '`Clicked ${e.action}`' } },
})
