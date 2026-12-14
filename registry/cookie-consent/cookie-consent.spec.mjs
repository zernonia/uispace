import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CookieConsent',
  slug: 'cookie-consent',
  block: 'Banner',
  description: 'A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.',
  controller: { create: 'createCookieConsent', from: '@uispace/core/blocks/cookie-consent', types: ['CookieKind'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'text', type: 'string', sync: 'setText' },
    { name: 'kinds', type: 'CookieKind[]', sync: 'setKinds' },
  ],
  events: [{ name: 'decide', type: '{ accepted: string[] }', option: 'onDecide' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      customize: 'Open the choices per kind of cookie.',
      flip: 'Switch one kind of cookie on or off: pass its id.',
      acceptAll: 'Accept every cookie.',
      rejectAll: 'Reject every optional cookie.',
      save: 'Save the choices as they are.',
      reopen: 'Show the notice again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'cookie-consent', 'data-block': '', ref: 'root' }, [
    when('!state.decided',
      el('div', { 'data-slot': 'cookie-consent-card', role: 'region', ':aria-label': 'state.title', ':data-leaving': "state.leaving ? '' : undefined", ':data-open': "state.open ? '' : undefined" }, [
        el('h2', {}, [text('state.title')]),
        el('p', {}, [text('state.text')]),
        el('div', { 'data-slot': 'cookie-consent-choices' }, [
          el('div', {}, [
            each('k', 'state.kinds', 'k.id', el('div', { 'data-slot': 'cookie-consent-kind' }, [
              el('span', {}, [el('strong', {}, [text('k.label')]), el('span', {}, [text('k.text')])]),
              el('button', { type: 'button', role: 'switch', 'data-slot': 'cookie-consent-switch', ':aria-checked': "k.on ? 'true' : 'false'", ':aria-disabled': "k.required ? 'true' : undefined", ':aria-label': 'k.label', '@click': 'controller.flip(k.id)' }, [el('span', { 'aria-hidden': 'true' })]),
            ])),
          ]),
        ]),
        el('div', { 'data-slot': 'cookie-consent-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.customize()' }, [text("state.open ? 'Hide choices' : 'Customize'")]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.rejectAll()' }, ['Reject all']),
          when('state.open',
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.save()' }, ['Save choices']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.acceptAll()' }, ['Accept all'])),
        ]),
      ]),
      el('p', { 'data-slot': 'cookie-consent-saved', role: 'status' }, ['Your cookie choices are saved. ', el('button', { type: 'button', '@click': 'controller.reopen()' }, ['Change them'])])),
  ]),
  demo: { imports: ['cookieKinds'], props: { title: "'We use cookies'", text: "'Some keep the site working; others help us understand what people use. You choose which.'", kinds: 'cookieKinds' }, events: { decide: '`Accepted ${e.accepted.join(", ") || "none"}`' } },
})
