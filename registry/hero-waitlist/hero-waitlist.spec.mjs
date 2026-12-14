import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeroWaitlist',
  slug: 'hero-waitlist',
  block: 'Hero',
  description: 'A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.',
  controller: { create: 'createHeroWaitlist', from: '@uispace/core/blocks/hero-waitlist', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'count', type: 'number', sync: 'setCount', optional: true },
    { name: 'avatars', type: 'string[]', sync: 'setAvatars', optional: true },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [{ name: 'join', type: '{ email: string; position: number }', option: 'onJoin' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      reset: 'Clear the form to enter another address.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-waitlist', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-joined': "state.joined ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-waitlist-inner' }, [
      when('state.badge', el('p', { 'data-slot': 'hero-waitlist-badge' }, [el('i', { 'aria-hidden': 'true' }), text('state.badge')])),
      el('h1', {}, [text('state.heading')]),
      el('p', { 'data-slot': 'hero-waitlist-sub' }, [text('state.subheading')]),
      when('!state.joined',
        el('form', { 'data-slot': 'hero-waitlist-form', novalidate: '' }, [
          el('input', { type: 'email', name: 'email', autocomplete: 'email', placeholder: 'you@company.com', 'aria-label': 'Email address', ':aria-invalid': "state.error ? 'true' : undefined" }),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, [text('state.button')]),
        ]),
        el('div', { 'data-slot': 'hero-waitlist-place', role: 'status' }, [
          el('span', {}, ['You’re in. Your place in line']),
          el('b', {}, [text('state.position')]),
          el('small', {}, ['We’ll write to ', text('state.email'), ' when it’s your turn.']),
          el('button', { type: 'button', 'data-slot': 'hero-waitlist-undo', '@click': 'controller.reset()' }, ['Use another email']),
        ])),
      el('p', { 'data-slot': 'hero-waitlist-error', 'aria-live': 'polite' }, [text('state.error')]),
      el('div', { 'data-slot': 'hero-waitlist-people' }, [
        el('span', { 'data-slot': 'hero-waitlist-avatars', 'aria-hidden': 'true' }, [each('a', 'state.avatars', 'a.id', el('i', { '--i': 'a.i', '--hue': 'a.hue' }, [when('a.img', el('img', { 'data-slot': 'hero-waitlist-image', ':src': 'a.img', alt: '', draggable: 'false', decoding: 'async' })), text('a.text')]))]),
        el('small', {}, [text('state.people')]),
      ]),
    ]),
  ]),
  demo: { imports: ['waitlistFaces'], props: { heading: "'Motion that ships to every framework'", subheading: "'uispace adds new blocks and templates every month. Join the list for early access and launch pricing.'", badge: "'Templates are coming in January'", count: '2418', avatars: 'waitlistFaces' }, events: { join: '`Joined as #${e.position}`' } },
})
