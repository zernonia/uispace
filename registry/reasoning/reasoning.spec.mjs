import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Reasoning',
  slug: 'reasoning',
  description: 'An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.',
  controller: { create: 'createReasoning', from: '@uispace/core/reasoning', types: [] },
  props: [
    { name: 'text', type: 'string', sync: 'setText' },
    // The model is still thinking.
    { name: 'streaming', type: 'boolean', sync: 'setStreaming', optional: true },
    // Seconds it took, when you know it.
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Unfold the thinking, or fold it away.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'reasoning', ref: 'root', ':data-open': "state.open ? '' : undefined", ':data-streaming': "state.streaming ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'reasoning-trigger', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
      el('span', { 'data-slot': 'reasoning-icon', 'aria-hidden': 'true' }),
      el('span', { 'data-slot': 'reasoning-label' }, [text('state.label')]),
      el('span', { 'data-slot': 'reasoning-caret', 'aria-hidden': 'true' }),
    ]),
    el('div', { 'data-slot': 'reasoning-panel' }, [
      el('div', { 'data-slot': 'reasoning-content' }, [el('p', {}, [text('state.text')])]),
    ]),
  ]),
  demo: { scene: { class: 'scene-answer', before: '<p class="scene-ask">Why does the motion feel the same everywhere?</p>' }, imports: ['thought'], state: { streaming: 'true' }, props: { text: 'thought', streaming: 'streaming' }, controls: [{ label: 'Toggle streaming', set: ['streaming', '!streaming'] }] },
})
