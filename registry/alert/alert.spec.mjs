import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Alert',
  slug: 'alert',
  description: 'A callout with an optional icon, a title and a description, in five tones.',
  controller: { create: 'createAlert', from: '@uispace/core/alert', types: ['AlertVariant'] },
  props: [{ name: 'variant', type: 'AlertVariant', sync: 'setVariant', optional: true }],
  events: [],
  slots: [{ name: 'icon' }, { name: 'title' }, { name: 'default' }],
  mount: 'root',
  template: el('div', { role: 'alert', 'data-slot': 'alert', ref: 'root', ':data-variant': "state.variant ?? 'default'" }, [
    el('span', { 'data-slot': 'alert-icon', 'aria-hidden': 'true' }, [slot('icon', null)]),
    el('div', { 'data-slot': 'alert-title' }, [slot('title', null)]),
    el('div', { 'data-slot': 'alert-description' }, [slot('default', null)]),
  ]),
  demo: {
    imports: ['cycle', 'alertVariants'],
    state: { variant: "'info'" },
    props: { variant: 'variant' },
    slots: { icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v5h1"></path></svg>', title: '<span>Your train is on time</span>' },
    content: '<span>Kyoto, platform 14 at 09:33. Boarding opens ten minutes before.</span>',
    controls: [{ label: 'Next tone', set: ['variant', 'cycle(alertVariants, variant)'] }],
  },
})
