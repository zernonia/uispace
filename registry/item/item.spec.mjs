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
      media: '<img class="item-demo-avatar" alt="" src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=132&amp;h=132&amp;q=75" />',
      title: '<span>Northern lights</span>',
      actions: '<button data-slot="button" data-variant="outline" type="button">View</button>',
    },
    content: '<span>Tromsø, Norway · 24 photos</span>',
  },
})
