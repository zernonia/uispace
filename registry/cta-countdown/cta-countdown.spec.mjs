import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CtaCountdown',
  slug: 'cta-countdown',
  block: 'CTA',
  description: 'A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.',
  controller: { create: 'createCtaCountdown', from: '@uispace/core/blocks/cta-countdown', types: [] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // When the countdown ends: a timestamp in milliseconds or a date string.
    { name: 'until', type: 'number | string', sync: 'setUntil' },
    { name: 'button', type: 'string', sync: 'setButton', optional: true },
    // The line shown once the time has come.
    { name: 'live', type: 'string', sync: 'setLive', optional: true },
  ],
  events: [{ name: 'action', type: '{ live: boolean }', option: 'onAction' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow the button.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'cta-countdown', 'data-block': '', ref: 'root', ':data-done': "state.done ? '' : undefined" }, [
    el('div', { 'data-slot': 'cta-countdown-panel' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
      when('!state.done',
        el('div', { 'data-slot': 'cta-countdown-clock' }, [
          el('p', { 'data-slot': 'sr-only' }, [text("'Starts in ' + state.spoken")]),
          each('u', 'state.units', 'u.id', el('div', { 'data-slot': 'cta-countdown-unit', 'aria-hidden': 'true' }, [
            el('span', { 'data-slot': 'cta-countdown-digits' }, [each('d', 'u.digits', 'd.id', el('span', { 'data-slot': 'cta-countdown-digit' }, [text('d.d')]))]),
            el('span', { 'data-slot': 'cta-countdown-label' }, [text('u.label')]),
          ])),
        ]),
        el('p', { 'data-slot': 'cta-countdown-live', role: 'status' }, [text('state.live')])),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.act()' }, [text('state.button')]),
    ]),
  ]),
  demo: { props: { title: "'uispace 2.0 launches soon'", subtitle: "'Forty new blocks and a page builder. Get a reminder when it’s out.'", until: 'Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4' }, events: { action: "e.live ? 'Open the launch' : 'Reminder set'" } },
})
