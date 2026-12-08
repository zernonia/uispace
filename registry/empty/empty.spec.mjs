import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Empty',
  slug: 'empty',
  description: 'The state shown when there is nothing yet: an icon, a title, a line and actions.',
  controller: { create: 'createEmpty', from: '@uiverse/core/empty', types: [] },
  props: [],
  events: [],
  slots: [{ name: 'icon' }, { name: 'title' }, { name: 'default' }, { name: 'actions' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'empty', ref: 'root' }, [
    el('div', { 'data-slot': 'empty-media', 'aria-hidden': 'true' }, [slot('icon', null)]),
    el('div', { 'data-slot': 'empty-title' }, [slot('title', null)]),
    el('div', { 'data-slot': 'empty-description' }, [slot('default', null)]),
    el('div', { 'data-slot': 'empty-actions' }, [slot('actions', null)]),
  ]),
  demo: {
    slots: {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7l9-4 9 4-9 4-9-4z"></path><path d="M3 12l9 4 9-4M3 17l9 4 9-4"></path></svg>',
      title: '<span>No projects yet</span>',
      actions: '<button data-slot="button" type="button">Create project</button>',
    },
    content: '<span>Start one and it will show up here.</span>',
  },
})
