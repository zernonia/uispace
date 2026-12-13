import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Item',
  slug: 'item',
  description: 'A row with media, a title and description, and actions, for lists, settings and results.',
  controller: { create: 'createItem', from: '@uispace/core/item', types: [] },
  props: [{ name: 'variant', type: "'default' | 'outline' | 'muted'", sync: 'setVariant', optional: true }],
  events: [],
  slots: [{ name: 'media' }, { name: 'title' }, { name: 'default' }, { name: 'actions' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'item', ref: 'root', ':data-variant': "state.variant ?? 'outline'" }, [
    el('div', { 'data-slot': 'item-media' }, [slot('media', null)]),
    el('div', { 'data-slot': 'item-content' }, [
      el('div', { 'data-slot': 'item-title' }, [slot('title', null)]),
      el('div', { 'data-slot': 'item-description' }, [slot('default', null)]),
    ]),
    el('div', { 'data-slot': 'item-actions' }, [slot('actions', null)]),
  ]),
  demo: {
    slots: {
      media: '<span class="item-demo-avatar">AU</span>',
      title: '<span>Aurora</span>',
      actions: '<button data-slot="button" data-variant="outline" type="button">Open</button>',
    },
    content: '<span>WebGL · updated 2 hours ago</span>',
  },
})
