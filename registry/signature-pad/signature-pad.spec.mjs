import { defineComponent, el, when } from '../spec.mjs'

export default defineComponent({
  name: 'SignaturePad',
  slug: 'signature-pad',
  description: 'Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.',
  controller: { create: 'createSignaturePad', from: '@uispace/core/signature-pad', types: [] },
  props: [],
  events: [{ name: 'change', type: '{ empty: boolean; dataUrl: string }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      undo: 'Take back the last stroke.',
      clear: 'Clear the signature.',
      toDataURL: 'Read the signature as a PNG data URL.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'signature-pad', ref: 'root', ':data-empty-pad': "state.empty ? '' : undefined" }, [
    el('div', { 'data-slot': 'signature-pad-surface', role: 'img', ':aria-label': "state.empty ? 'Signature, empty' : 'Signature'" }, [el('canvas', { 'data-slot': 'signature-pad-canvas', 'aria-hidden': 'true' })]),
    when('state.empty', el('span', { 'data-slot': 'signature-pad-hint', 'aria-hidden': 'true' }, ['Sign here'])),
    el('span', { 'data-slot': 'signature-pad-line', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'signature-pad-actions' }, [
      el('button', { type: 'button', 'data-slot': 'signature-pad-undo', ':disabled': 'state.empty', '@click': 'controller.undo()' }, ['Undo']),
      el('button', { type: 'button', 'data-slot': 'signature-pad-clear', ':disabled': 'state.empty', '@click': 'controller.clear()' }, ['Clear']),
    ]),
  ]),
  demo: { scene: { class: 'scene-doc', before: '<p class="scene-text"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p>', after: '<p class="scene-hint">Sign with a mouse, a finger or a pen</p>' }, events: { change: "e.empty ? 'Cleared' : 'Signed'" } },
})
