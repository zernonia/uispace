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
      title: '<span>Cabin in Lofoten</span>',
      description: '<span>Two nights, 11 to 13 March</span>',
      action: '<span data-slot="badge" >★ 4.9</span>',
      footer: '<button data-slot="button" data-variant="solid" type="button">Reserve for $240</button>',
    },
    content: '<div class="card-demo"><img class="card-demo-photo" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=360&amp;q=75" /><span>On the edge of a quiet fjord, with a sauna and a rowing boat.</span></div>',
  },
})
