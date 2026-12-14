import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'SwipeDeck',
  slug: 'swipe-deck',
  description: 'A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.',
  controller: { create: 'createSwipeDeck', from: '@uispace/core/swipe-deck', types: ['SwipeDeckItem', 'SwipeDeckSwipe'] },
  props: [{ name: 'items', type: 'SwipeDeckItem[]', sync: 'setItems' }],
  events: [
    { name: 'swipe', type: 'SwipeDeckSwipe', option: 'onSwipe' },
    { name: 'undo', type: 'SwipeDeckSwipe', option: 'onUndo' },
  ],
  slots: [
    { name: 'card', arg: { name: 'item', type: 'SwipeDeckItem' } },
    { name: 'empty' },
  ],
  // The element whose children are the cards; the gesture binds here.
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      fling: 'Swipe the top card away: pass 1 for right, -1 for left.',
      undo: 'Bring the last card back.',
    },
  },
  mount: 'stack',
  template: el('div', { 'data-slot': 'swipe-deck' }, [
    el('div', { 'data-slot': 'swipe-deck-stack', ref: 'stack' }, [
      each('item', 'state.cards', 'item.id',
        el('article', { 'data-slot': 'swipe-deck-card', 'data-card': '', ':data-id': 'item.id', '--swipe-deck-card-color': 'item.color' }, [
          when('item.image', el('img', { 'data-slot': 'swipe-deck-card-image', ':src': 'item.image', alt: '', draggable: 'false', decoding: 'async' })),
          slot('card', 'item', [
            el('h3', { 'data-slot': 'swipe-deck-card-title' }, [text('item.title')]),
            el('p', { 'data-slot': 'swipe-deck-card-subtitle' }, [text('item.subtitle')]),
          ]),
        ])),
      when('state.cards.length === 0',
        el('p', { 'data-slot': 'swipe-deck-empty' }, [slot('empty', null, ['That’s every card.'])])),
    ]),
    el('div', { 'data-slot': 'swipe-deck-actions' }, [
      el('button', { type: 'button', 'data-slot': 'button', '@click': 'controller.fling(-1)', ':disabled': 'state.cards.length === 0' }, ['Nope']),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', '@click': 'controller.undo()', ':disabled': '!state.canUndo' }, ['Undo']),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.fling(1)', ':disabled': 'state.cards.length === 0' }, ['Like']),
    ]),
  ]),
})
