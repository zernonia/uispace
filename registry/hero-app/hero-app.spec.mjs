import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroApp',
  slug: 'hero-app',
  block: 'Hero',
  description: 'A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.',
  controller: { create: 'createHeroApp', from: '@uispace/core/blocks/hero-app', types: ['PhoneScreen'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'screens', type: 'PhoneScreen[]', sync: 'setScreens' },
    { name: 'rating', type: 'string', sync: 'setRating', optional: true },
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [{ name: 'store', type: "{ store: 'apple' | 'google' }", option: 'onStore' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      show: 'Show one phone screen by its index.',
      store: 'Follow a store button: pass "apple" or "google".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-app', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-app-copy' }, [
      el('h1', {}, [text('state.heading')]),
      el('p', {}, [text('state.subheading')]),
      el('div', { 'data-slot': 'hero-app-stores' }, [
        el('button', { type: 'button', 'data-slot': 'hero-app-store', 'data-store': 'apple', '@click': "controller.store('apple')" }, [el('small', {}, ['Download on the']), el('b', {}, ['App Store'])]),
        el('button', { type: 'button', 'data-slot': 'hero-app-store', 'data-store': 'google', '@click': "controller.store('google')" }, [el('small', {}, ['Get it on']), el('b', {}, ['Google Play'])]),
      ]),
      when('state.rating', el('p', { 'data-slot': 'hero-app-rating' }, [el('span', { 'aria-hidden': 'true' }, ['★★★★★']), text('state.rating')])),
    ]),
    el('div', { 'data-slot': 'hero-app-stage' }, [
      el('div', { 'data-slot': 'hero-app-phone', role: 'group', 'aria-roledescription': 'carousel', 'aria-label': 'App screens' }, [
        el('div', { 'data-slot': 'hero-app-strip', '--shift': 'state.shift' }, [
          each('s', 'state.screens', 's.id', el('div', { 'data-slot': 'hero-app-screen', '--hue': 's.hue', ':aria-hidden': "s.on ? undefined : 'true'" }, [
            el('small', {}, [text('s.title')]),
            el('b', {}, [text('s.stat')]),
            el('span', {}, [text('s.label')]),
            el('div', { 'data-slot': 'hero-app-bars', 'aria-hidden': 'true' }, [each('b', 's.bars', 'b.id', el('i', { '--h': 'b.h', '--j': 'b.j' }))]),
            el('div', { 'data-slot': 'hero-app-rows', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]),
          ])),
        ]),
      ]),
      el('div', { 'data-slot': 'hero-app-dots' }, [
        each('d', 'state.dots', 'd.id', el('button', { type: 'button', ':aria-label': 'd.label', ':aria-current': "d.on ? 'true' : undefined", '@click': 'controller.show(d.i)' })),
      ]),
    ]),
  ]),
  demo: { imports: ['phoneScreens'], props: { heading: "'Your money, finally in one place'", subheading: "'Every account, card and goal on one screen, with a nudge before a bill lands. Free for your first year.'", screens: 'phoneScreens', rating: "'4.9 from 12,000 ratings'" }, events: { store: '`Opened the ${e.store} store`' } },
})
