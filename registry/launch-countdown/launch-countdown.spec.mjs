import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import FlipClock from '../flip-clock/flip-clock.spec.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'

export default defineComponent({
  name: 'LaunchCountdown',
  slug: 'launch-countdown',
  block: 'CTA',
  description: 'A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.',
  controller: { create: 'createLaunchCountdown', from: '@uispace/core/blocks/launch-countdown', types: ['Avatar'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
    { name: 'days', type: 'number', sync: 'setDays', optional: true },
    { name: 'people', type: 'Avatar[]', sync: 'setPeople', optional: true },
    { name: 'count', type: 'number', sync: 'setCount', optional: true },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [
    { name: 'join', type: '{ email: string }', option: 'onJoin' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      join: 'Join the waitlist: pass the email address.',
    },
  },
  mount: 'root',
  template: section('launch-countdown', [
    head(),
    use(FlipClock, { ':to': 'state.to' }),
    when('state.joined',
      el('p', { 'data-slot': 'launch-countdown-thanks', role: 'status' }, [text('state.thanks')]),
      el('form', { 'data-slot': 'launch-countdown-form', novalidate: '' }, [
        el('input', { 'data-slot': 'input', type: 'email', name: 'email', placeholder: 'you@company.com', 'aria-label': 'Email', autocomplete: 'email' }),
        el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, [text('state.button')]),
      ])),
    when('state.error', el('p', { 'data-slot': 'launch-countdown-error', role: 'alert' }, [text('state.error')])),
    el('div', { 'data-slot': 'launch-countdown-people' }, [use(AvatarStack, { ':items': 'state.people', ':max': '5' }), el('small', {}, [text('state.countText')])]),
  ]),
  demo: { imports: ['boardPeople'], props: { heading: "'uispace 1.0 lands soon'", subheading: "'Be first to know.'", days: '3', people: 'boardPeople', count: '1280' }, events: { join: '`Joined: ${e.email}`' } },
})
