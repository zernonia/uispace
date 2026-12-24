import { defineComponent, el, text, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'DeviceFrame',
  slug: 'device-frame',
  description: 'An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.',
  controller: { create: 'createDeviceFrame', from: '@uispace/core/device-frame', types: ['Device'] },
  props: [
    // iphone, android or browser.
    { name: 'device', type: 'Device', sync: 'setDevice', optional: true },
    // The address shown in the browser frame.
    { name: 'url', type: 'string', sync: 'setUrl', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'device-frame', ref: 'root', ':data-device': 'state.device' }, [
    when("state.device === 'browser'",
      el('div', { 'data-slot': 'device-frame-bar' }, [
        el('span', { 'data-slot': 'device-frame-dots', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'device-frame-url' }, [text('state.url')]),
      ]),
      el('span', { 'data-slot': 'device-frame-notch', 'aria-hidden': 'true' })),
    el('div', { 'data-slot': 'device-frame-screen' }, [slot('default', null)]),
  ]),
  demo: {
    state: { device: "'iphone'" },
    props: { device: 'device' },
    content: '<div class="device-demo"><small>9:41</small><strong>Good morning</strong><span>Kyoto is 14° and clear</span><i class="device-demo-photo"></i><b>Today</b><em>🍵 Tea house, 10:00</em><em>⛩️ Fushimi Inari, 13:30</em><em>🍜 Ramen with Maya</em></div>',
    controls: [{ label: 'iPhone', set: ['device', "'iphone'"] }, { label: 'Android', set: ['device', "'android'"] }, { label: 'Browser', set: ['device', "'browser'"] }],
  },
})
