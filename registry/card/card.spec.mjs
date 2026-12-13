import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Card',
  slug: 'card',
  description: 'A surface with a header (title, description, action), content and a footer.',
  controller: { create: 'createCard', from: '@uispace/core/card', types: [] },
  props: [],
  events: [],
  slots: [{ name: 'title' }, { name: 'description' }, { name: 'action' }, { name: 'default' }, { name: 'footer' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'card', ref: 'root' }, [
    el('div', { 'data-slot': 'card-header' }, [
      el('div', { 'data-slot': 'card-title' }, [slot('title', null)]),
      el('div', { 'data-slot': 'card-description' }, [slot('description', null)]),
      el('div', { 'data-slot': 'card-action' }, [slot('action', null)]),
    ]),
    el('div', { 'data-slot': 'card-content' }, [slot('default', null)]),
    el('div', { 'data-slot': 'card-footer' }, [slot('footer', null)]),
  ]),
  demo: {
    slots: {
      title: '<span>Upgrade to Team</span>',
      description: '<span>Shared libraries for everyone, every framework.</span>',
      action: '<span data-slot="badge" data-variant="solid">$24</span>',
      footer: '<button data-slot="button" type="button">Upgrade</button>',
    },
    content: '<p class="card-demo">Ten seats, shared libraries and a private Figma kit.</p>',
  },
})
