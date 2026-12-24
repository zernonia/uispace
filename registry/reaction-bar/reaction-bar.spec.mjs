import { defineComponent, el, text, each, prim } from '../spec.mjs'

export default defineComponent({
  name: 'ReactionBar',
  slug: 'reaction-bar',
  description: 'Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.',
  controller: { create: 'createReactionBar', from: '@uispace/core/reaction-bar', types: ['Reaction'] },
  props: [
    { name: 'reactions', type: 'Reaction[]', sync: 'setReactions' },
    { name: 'palette', type: '{ emoji: string; label: string }[]', sync: 'setPalette', optional: true },
  ],
  events: [{ name: 'react', type: '{ emoji: string; on: boolean }', option: 'onReact' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Add your reaction, or take it back: pass the emoji.',
      pick: 'Add a new reaction: pass the emoji and its name.',
      picker: 'Open the emoji picker, or close it.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'reaction-bar', ref: 'root', role: 'group', 'aria-label': 'Reactions' }, [
    each('r', 'state.pills', 'r.emoji', el('button', { type: 'button', 'data-slot': 'reaction-bar-pill', ':aria-pressed': "r.on ? 'true' : 'false'", ':aria-label': 'r.aria', ':data-bump': "r.bump ? '' : undefined", '@click': 'controller.toggle(r.emoji)' }, [
      el('span', { 'aria-hidden': 'true' }, [text('r.emoji')]),
      el('b', { 'aria-hidden': 'true' }, [text('r.count')]),
    ])),
    // The picker is UI SDK's Popover: focus moves in when it opens, Escape or a click away closes
    // it, and focus goes back to the + button.
    el('span', { 'data-slot': 'reaction-bar-add' }, [
      prim('Popover', { ':open': 'state.open', '@openChange': 'controller.picker($value)' }, [
        prim('PopoverTrigger', { 'data-part': 'reaction-bar-more', 'aria-label': 'Add a reaction' }, ['+']),
        prim('PopoverContent', { 'data-part': 'reaction-bar-picker', 'aria-label': 'Pick a reaction', side: 'top', align: 'start' }, [
          each('x', 'state.palette', 'x.emoji', el('button', { type: 'button', ':aria-label': 'x.label', '--i': 'x.i', '@click': 'controller.pick(x.emoji, x.label)' }, [el('span', { 'aria-hidden': 'true' }, [text('x.emoji')])])),
        ]),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-post', before: '<span class="scene-avatar" data-who="maya"></span><span class="scene-who"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span>' }, imports: ['reactions'], props: { reactions: 'reactions' }, events: { react: '`${e.on ? "Added" : "Removed"} ${e.emoji}`' } },
})
