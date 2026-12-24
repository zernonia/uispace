import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Timer',
  slug: 'timer',
  description: 'A countdown with a draining ring, start, pause and reset, and a pulse when time is up.',
  controller: { create: 'createTimer', from: '@uispace/core/timer', types: [] },
  props: [{ name: 'duration', type: 'number', sync: 'setDuration' }],
  events: [{ name: 'complete', type: '{ duration: number }', option: 'onComplete' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Start the countdown, or pause it.',
      reset: 'Put the countdown back to the start.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'timer', ref: 'root', ':data-running': "state.running ? '' : undefined", ':data-done': "state.done ? '' : undefined", '--timer-progress': 'state.progress' }, [
    el('div', { 'data-slot': 'timer-face', role: 'timer', ':aria-label': 'state.label' }, [
      el('span', { 'data-slot': 'timer-ring', 'aria-hidden': 'true' }),
      el('span', { 'data-slot': 'timer-text' }, [text('state.text')]),
    ]),
    el('div', { 'data-slot': 'timer-actions' }, [
      el('button', { type: 'button', 'data-slot': 'timer-toggle', '@click': 'controller.toggle()' }, [text("state.running ? 'Pause' : 'Start'")]),
      el('button', { type: 'button', 'data-slot': 'timer-reset', '@click': 'controller.reset()' }, ['Reset']),
    ]),
  ]),
  demo: { scene: { class: 'scene-ring', before: '<span class="scene-who"><b>🍵 Green tea</b><small>Steep, then pour</small></span>' }, props: { duration: '10' }, events: { complete: '`${e.duration}s are up`' } },
})
