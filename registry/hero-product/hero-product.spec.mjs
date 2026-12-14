import { defineComponent, el, text, when } from '../spec.mjs'
import { appWindow } from '../_app-window.mjs'

export default defineComponent({
  name: 'HeroProduct',
  slug: 'hero-product',
  block: 'Hero',
  description: 'A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.',
  controller: { create: 'createHeroProduct', from: '@uispace/core/blocks/hero-product', types: ['HeroAction', 'AppScreen'] },
  props: [
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    // A phrase from the title to underline.
    { name: 'highlight', type: 'string', sync: 'setHighlight', optional: true },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    // A small line under the buttons, e.g. "No card needed".
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    // The screen in the window: name, url, nav, active, heading, action, stats, columns and rows.
    { name: 'app', type: 'AppScreen', sync: 'setApp' },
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
  template: el('section', { 'data-slot': 'hero-product', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-product-copy' }, [
      when('state.badge', el('span', { 'data-slot': 'hero-product-badge' }, [text('state.badge')])),
      el('h1', { 'data-slot': 'hero-product-title' }, [
        text('state.before'),
        when('state.mark', el('mark', { 'data-slot': 'hero-product-mark' }, [
          text('state.mark'),
          el('svg', { viewBox: '0 0 300 20', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [el('path', { d: 'M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14', pathLength: '1' })]),
        ])),
        text('state.after'),
      ]),
      when('state.subtitle', el('p', { 'data-slot': 'hero-product-subtitle' }, [text('state.subtitle')])),
      el('div', { 'data-slot': 'hero-product-actions' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
        when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
      ]),
      when('state.note', el('p', { 'data-slot': 'hero-product-note' }, [text('state.note')])),
    ]),
    el('div', { 'data-slot': 'hero-product-stage' }, [appWindow('state.app')]),
  ]),
  demo: {
    imports: ['ledgerApp'],
    props: { badge: "'Invoices now chase themselves'", title: "'Get paid before the coffee gets cold'", highlight: "'coffee gets cold'", subtitle: "'Tally sends the invoice, nudges the client on day three and reconciles the payment, so the studio can get back to the work.'", primary: "'Start a free month'", secondary: "'See it in 90 seconds'", note: "'No card. Cancel by deleting your account.'", app: 'ledgerApp' },
    events: { action: '`Clicked ${e.action}`' },
  },
})
