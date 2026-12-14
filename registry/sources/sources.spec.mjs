import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Sources',
  slug: 'sources',
  description: 'The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.',
  controller: { create: 'createSources', from: '@uispace/core/sources', types: ['Source'] },
  props: [
    { name: 'items', type: 'Source[]', sync: 'setItems' },
    { name: 'open', type: 'boolean', sync: 'setOpen', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Unfold the list of sources, or fold it away.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'sources', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'sources-trigger', ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }, [
      el('span', { 'data-slot': 'sources-stack', 'aria-hidden': 'true' }, [
        each('row', 'state.rows.slice(0, 4)', 'row.id', el('i', { '--hue': 'row.hue' }, [text('row.initial')])),
      ]),
      el('span', {}, [text('state.label')]),
      el('span', { 'data-slot': 'sources-caret', 'aria-hidden': 'true' }),
    ]),
    el('div', { 'data-slot': 'sources-panel' }, [
      el('ol', { 'data-slot': 'sources-list' }, [
        each('row', 'state.rows', 'row.id', el('li', { '--i': 'row.index' }, [
          el('a', { 'data-slot': 'sources-link', ':href': 'row.url', target: '_blank', rel: 'noopener' }, [
            el('i', { 'aria-hidden': 'true', '--hue': 'row.hue' }, [text('row.initial')]),
            el('span', {}, [el('b', {}, [text('row.title')]), el('small', {}, [text('row.host')])]),
          ]),
        ])),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-answer', before: '<p class="scene-text"><b>UI SDK</b> gives every framework the same accessible parts; uispace adds a theme and motion on top, generated for six frameworks from one spec.</p>' }, imports: ['sourceLinks'], props: { items: 'sourceLinks' } },
})
