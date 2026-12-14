import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'CtaBanner',
  slug: 'cta-banner',
  block: 'CTA',
  description: 'A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.',
  controller: { create: 'createCtaBanner', from: '@uispace/core/blocks/cta-banner', types: [] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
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
  template: el('section', { 'data-slot': 'cta-banner', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'cta-banner-panel' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
      el('div', { 'data-slot': 'cta-banner-actions' }, [
        el('button', { type: 'button', 'data-slot': 'cta-banner-primary', '@click': "controller.act('primary')" }, [text('state.primary')]),
        when('state.secondary', el('button', { type: 'button', 'data-slot': 'cta-banner-secondary', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
      ]),
    ]),
  ]),
  demo: { props: { title: "'Ship motion you’re proud of'", subtitle: "'Start with the open components today. Copy a block, change the words, ship it.'", primary: "'Start building'", secondary: "'Talk to us'" }, events: { action: '`Clicked ${e.action}`' } },
})
