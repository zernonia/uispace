import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

const icon = (d) => el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, [el('path', { d })])

export default defineComponent({
  name: 'HeroRequest',
  slug: 'hero-request',
  block: 'Hero',
  description: 'A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.',
  controller: { create: 'createHeroRequest', from: '@uispace/core/blocks/hero-request', types: ['RequestSample', 'RequestCase'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    // A small line under the buttons.
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    // The same request in each language; `{{to}}` in the code becomes the chosen case's `to`.
    { name: 'samples', type: 'RequestSample[]', sync: 'setSamples' },
    // What can be tried: who it goes to, the steps it takes and how it ends.
    { name: 'cases', type: 'RequestCase[]', sync: 'setCases' },
    { name: 'sender', type: 'string', sync: 'setSender', optional: true },
    { name: 'message', type: 'string', sync: 'setMessage', optional: true },
    // The panel's own button.
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
    { name: 'send', type: '{ id: string }', option: 'onSend' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow a button: pass "primary" or "secondary".',
      choose: 'Choose who the message goes to and send it: pass the case’s id.',
      language: 'Show the code in another language: pass the sample’s id.',
      dispatch: 'Send the example request again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-request', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-request-layout' }, [
      el('div', { 'data-slot': 'hero-request-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', { 'data-slot': 'hero-request-subheading' }, [text('state.subheading')])),
        el('div', { 'data-slot': 'hero-request-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
          when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
        ]),
        when('state.note', el('p', { 'data-slot': 'hero-request-note' }, [text('state.note')])),
      ]),
      el('div', { 'data-slot': 'hero-request-panel' }, [
        el('div', { 'data-slot': 'hero-request-bar' }, [
          prim('SegmentedControl', { 'data-part': 'hero-request-languages', 'aria-label': 'Language', ':value': 'state.sample', '@valueChange': 'controller.language($value)' }, [
            prim('SegmentedControlIndicator'),
            each('s', 'state.samples', 's.id', prim('SegmentedControlItem', { ':value': 's.id' }, [text('s.label')])),
          ]),
        ]),
        el('pre', { 'data-slot': 'hero-request-code', tabindex: '0', 'aria-label': 'The request' }, [el('code', {}, [
          each('l', 'state.lines', 'l.id', el('span', { 'data-slot': 'hero-request-line' }, [each('t', 'l.tokens', 't.id', el('span', { ':data-kind': 't.kind' }, [text('t.text')]))])),
        ])]),
        el('div', { 'data-slot': 'hero-request-try' }, [
          prim('RadioGroup', { 'data-variant': 'chips', 'data-part': 'hero-request-cases', 'aria-label': 'Send it to', ':value': 'state.pick', '@valueChange': 'controller.choose($value)' }, [
            each('c', 'state.cases', 'c.id', prim('Radio', { ':value': 'c.id' }, [text('c.label')])),
          ]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': 'state.running', '@click': 'controller.dispatch()' }, [text('state.sendLabel')]),
        ]),
        el('div', { 'data-slot': 'hero-request-result' }, [
          el('ol', { 'data-slot': 'hero-request-steps' }, [
            each('x', 'state.steps', 'x.id', el('li', { ':data-state': 'x.state', ':data-shown': "x.shown ? '' : undefined" }, [
              el('i', { 'aria-hidden': 'true' }, [when("x.state === 'ok'", icon('M20 6 9 17l-5-5'), icon('M5 12h14'))]),
              el('span', {}, [el('b', {}, [text('x.label')]), el('small', {}, [text('x.text')])]),
              when('x.time', el('time', {}, [text('x.time')])),
            ])),
          ]),
          el('div', { 'data-slot': 'hero-request-phone', 'aria-hidden': 'true', ':data-arrived': "state.arrived ? '' : undefined" }, [
            el('div', { 'data-slot': 'hero-request-message' }, [
              el('p', {}, [el('b', {}, [text('state.sender')]), el('small', {}, [text('state.app')])]),
              el('p', {}, [text('state.message')]),
            ]),
          ]),
        ]),
        el('p', { 'data-slot': 'hero-request-status', role: 'status' }, [text('state.status')]),
      ]),
    ]),
  ]),
  demo: {
    imports: ['requestSamples', 'requestCases'],
    props: { heading: "'Send it once. It arrives.'", subheading: "'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'", primary: "'Get API keys'", secondary: "'Read the docs'", note: "'1,000 messages free every month. No card.'", samples: 'requestSamples', cases: 'requestCases', sender: "'Corner Bakery'", message: "'Your order is ready. Show 4829 at the counter.'" },
    events: { action: '`Clicked ${e.action}`', send: '`Sent to ${e.id}`' },
  },
})
