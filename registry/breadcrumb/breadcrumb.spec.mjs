import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Breadcrumb',
  slug: 'breadcrumb',
  description: 'A trail of links to the current page; long trails fold their middle into an ellipsis.',
  controller: { create: 'createBreadcrumb', from: '@uispace/core/breadcrumb', types: ['Crumb'] },
  props: [
    { name: 'items', type: 'Crumb[]', sync: 'setItems' },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      expand: 'Show the folded middle of the trail.',
    },
  },
  mount: 'root',
  template: el('nav', { 'aria-label': 'Breadcrumb', 'data-slot': 'breadcrumb-nav', ref: 'root' }, [
    el('ol', { 'data-slot': 'breadcrumb' }, [
      each('crumb', 'state.entries', 'crumb.id',
        el('li', { 'data-slot': 'breadcrumb-item' }, [
          when('crumb.ellipsis',
            el('button', { type: 'button', 'data-slot': 'breadcrumb-ellipsis', 'aria-label': 'Show the full path', '@click': 'controller.expand()' }, ['…']),
            when('crumb.current',
              el('span', { 'aria-current': 'page', 'data-slot': 'breadcrumb-page' }, [text('crumb.label')]),
              el('a', { 'data-slot': 'breadcrumb-link', ':href': "crumb.href ?? '#'" }, [text('crumb.label')]))),
        ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-page', after: '<b class="scene-title">Data table</b><p class="scene-text">Sortable columns, row selection and a sticky header, in six frameworks.</p>' }, imports: ['crumbs'], props: { items: 'crumbs' } },
})
