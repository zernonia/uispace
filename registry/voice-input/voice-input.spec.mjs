import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'VoiceInput',
  slug: 'voice-input',
  description: 'Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.',
  controller: { create: 'createVoiceInput', from: '@uispace/core/voice-input', types: [] },
  props: [
    // The language spoken, "en-GB".
    { name: 'language', type: 'string', sync: 'setLanguage', optional: true },
    // Turn speech to words with the browser; false only draws the voice.
    { name: 'transcribe', type: 'boolean', sync: 'setTranscribe', optional: true },
    // Your own live transcript, from a speech service.
    { name: 'text', type: 'string', sync: 'setText', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    // Act out a made-up voice saying this instead of using the microphone (demos, tests).
    { name: 'sample', type: 'string', sync: 'setSample', optional: true },
  ],
  events: [
    { name: 'start', type: 'object', option: 'onStart' },
    { name: 'stop', type: '{ text: string; seconds: number }', option: 'onStop' },
    { name: 'cancel', type: 'object', option: 'onCancel' },
    { name: 'error', type: "{ reason: 'blocked' | 'missing' }", option: 'onError' },
  ],
  slots: [],
  agent: { actions: { finish: 'Stop listening and keep the words.', cancel: 'Stop and throw the words away.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'voice-input', ref: 'root', role: 'group', 'aria-label': 'Voice input', ':data-phase': 'state.phase' }, [
    el('p', { 'data-slot': 'voice-input-words', 'aria-live': 'polite' }, [
      when('state.error', el('span', { 'data-slot': 'voice-input-error' }, [text('state.error')]), el('span', {}, [
        when('state.text', el('span', {}, [text('state.said'), ' ', el('i', {}, [text('state.next')])]), el('span', { 'data-slot': 'voice-input-hint' }, [text("state.on ? 'Listening…' : state.hint")])),
      ])),
    ]),
    el('div', { 'data-slot': 'voice-input-bar' }, [
      el('button', { type: 'button', 'data-slot': 'voice-input-cancel', 'aria-label': 'Cancel', ':inert': "state.on ? undefined : true", '@click': 'controller.cancel()' }),
      el('canvas', { 'data-slot': 'voice-input-wave', 'aria-hidden': 'true' }),
      el('time', { 'data-slot': 'voice-input-time' }, [text('state.time')]),
      el('button', { type: 'button', 'data-slot': 'voice-input-button', ':aria-label': 'state.label', ':aria-pressed': "state.on ? 'true' : 'false'", ':aria-busy': "state.wait ? 'true' : 'false'", '@click': 'controller.toggle()' }, [el('i', { 'aria-hidden': 'true' })]),
    ]),
  ]),
  demo: {
    props: { sample: "'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'", placeholder: "'Press the microphone and talk'" },
    events: { stop: '`${e.seconds}s: ${e.text || "nothing said"}`', cancel: '`Cancelled`' },
  },
})
