import { defineComponent, el, text } from '../spec.mjs'

const icon = (name, d) => el('svg', { viewBox: '0 0 20 20', 'aria-hidden': 'true', 'data-icon': name }, [el('path', { d })])

export default defineComponent({
  name: 'SlideToConfirm',
  slug: 'slide-to-confirm',
  description: 'For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.',
  controller: { create: 'createSlideToConfirm', from: '@uispace/core/slide-to-confirm', types: ['ConfirmMode', 'ConfirmStatus'] },
  props: [
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'mode', type: 'ConfirmMode', sync: 'setMode', optional: true },
    { name: 'tone', type: "'primary' | 'danger'", sync: 'setTone', optional: true },
    // Yours to set while the work is under way. Without it, confirming goes straight to done.
    { name: 'status', type: 'ConfirmStatus', sync: 'setStatus', optional: true },
    { name: 'pendingLabel', type: 'string', sync: 'setPendingLabel', optional: true },
    { name: 'doneLabel', type: 'string', sync: 'setDoneLabel', optional: true },
    { name: 'failedLabel', type: 'string', sync: 'setFailedLabel', optional: true },
    { name: 'holdFor', type: 'number', sync: 'setHoldFor', optional: true },
    { name: 'disabled', type: 'boolean', sync: 'setDisabled', optional: true },
  ],
  events: [{ name: 'confirm', type: '{ mode: ConfirmMode }', option: 'onConfirm' }],
  slots: [],
  agent: { actions: { reset: 'Make it ready to be confirmed again.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'slide-to-confirm', ref: 'root', ':data-mode': 'state.mode', ':data-tone': 'state.tone', ':data-status': 'state.status', ':data-armed': "state.armed ? '' : undefined", ':data-disabled': "state.disabled ? '' : undefined" }, [
    el('div', { 'data-slot': 'slide-to-confirm-track' }, [
      el('span', { 'data-slot': 'slide-to-confirm-label', 'aria-hidden': 'true' }, [text('state.armed ? state.hint : state.said')]),
      el('span', { 'data-slot': 'slide-to-confirm-fill', 'aria-hidden': 'true' }, [el('span', { 'data-slot': 'slide-to-confirm-label' }, [text('state.armed ? state.hint : state.said')])]),
      el('button', { type: 'button', 'data-slot': 'slide-to-confirm-thumb', ':aria-label': 'state.label', ':disabled': 'state.disabled', ':aria-disabled': "state.busy ? 'true' : undefined" }, [
        icon('go', 'm5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500'),
        icon('wait', 'M10 3a7 7 0 1 0 7 7'),
        icon('done', 'm4.500 10.500 3.800 3.800 7.500-8.300'),
        icon('failed', 'm5.500 5.500 9 9M14.500 5.500l-9 9'),
      ]),
    ]),
    el('span', { 'data-slot': 'sr-only', role: 'status' }, [text('state.live')]),
  ]),
  demo: {
    scene: { class: 'scene-pay', before: '<span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>' },
    props: { label: "'Slide to pay'", doneLabel: "'Paid. See you on board'" },
    events: { confirm: '`Paid €38.00`' },
  },
})
