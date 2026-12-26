import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'StreamingMessage',
  slug: 'streaming-message',
  description: 'An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.',
  controller: { create: 'createStreamingMessage', from: '@uispace/core/streaming-message', types: [] },
  props: [
    // Every answer so far, as markdown; the shown one may still be growing.
    { name: 'answers', type: 'string[]', sync: 'setAnswers' },
    { name: 'index', type: 'number', sync: 'setIndex', optional: true },
    // More text is on its way.
    { name: 'streaming', type: 'boolean', sync: 'setStreaming', optional: true },
    // Words a second.
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
    { name: 'writeIn', type: 'boolean', sync: 'setWriteIn', optional: true },
  ],
  events: [
    { name: 'retry', type: 'object', option: 'onRetry' },
    { name: 'rate', type: "{ value: 'up' | 'down' | null }", option: 'onRate' },
    { name: 'answerChange', type: '{ index: number }', option: 'onAnswerChange' },
  ],
  slots: [],
  agent: { actions: { copy: 'Copy the answer.', retry: 'Ask for another answer.', rate: 'Rate the answer: pass "up" or "down".', turn: 'Show the answer before (-1) or after (1).', skip: 'Show the rest at once.' } },
  mount: 'root',
  template: el('article', { 'data-slot': 'streaming-message', ref: 'root', ':data-busy': "state.busy ? '' : undefined", ':aria-busy': "state.busy ? 'true' : 'false'" }, [
    el('div', { 'data-slot': 'streaming-message-text' }),
    el('footer', { 'data-slot': 'streaming-message-actions', ':inert': 'state.busy ? true : undefined' }, [
      when('state.many', el('span', { 'data-slot': 'streaming-message-turn' }, [
        el('button', { type: 'button', 'data-icon': 'back', 'aria-label': 'Previous answer', ':disabled': 'state.first', '@click': 'controller.turn(-1)' }),
        el('span', { 'aria-live': 'polite' }, [text('state.place')]),
        el('button', { type: 'button', 'data-icon': 'on', 'aria-label': 'Next answer', ':disabled': 'state.last', '@click': 'controller.turn(1)' }),
      ])),
      el('button', { type: 'button', ':data-icon': "state.copied ? 'done' : 'copy'", ':aria-label': "state.copied ? 'Copied' : 'Copy'", '@click': 'controller.copy()' }),
      el('button', { type: 'button', 'data-icon': 'up', 'aria-label': 'Good answer', ':aria-pressed': "state.up ? 'true' : 'false'", '@click': "controller.rate('up')" }),
      el('button', { type: 'button', 'data-icon': 'down', 'aria-label': 'Bad answer', ':aria-pressed': "state.down ? 'true' : 'false'", '@click': "controller.rate('down')" }),
      el('button', { type: 'button', 'data-icon': 'retry', 'aria-label': 'Try again', '@click': 'controller.retry()' }),
    ]),
  ]),
  demo: {
    scene: { class: 'scene-chatlog', before: '<p class="scene-ask">Which spring should I use for a drawer?</p>' },
    imports: ['streamAnswers'],
    state: { at: '0' },
    props: { answers: 'streamAnswers', index: 'at' },
    sets: { retry: ['at', 'at === 1 ? 0 : 1'], answerChange: ['at', 'e.index'] },
    events: { retry: '`Trying again`', rate: '`${e.value ? "Rated " + e.value : "Rating removed"}`', answerChange: '`Answer ${e.index + 1}`' },
  },
})
