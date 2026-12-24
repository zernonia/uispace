import { defineComponent, el } from '../spec.mjs'

export default defineComponent({
  name: 'ExpandingSearch',
  slug: 'expanding-search',
  description: 'A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.',
  controller: { create: 'createExpandingSearch', from: '@uispace/core/expanding-search', types: [] },
  props: [],
  // Not "search": <input type=search> fires a native event by that name.
  events: [{ name: 'query', type: '{ query: string }', option: 'onSearch' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open the search field.',
      close: 'Close the search field.',
      toggle: 'Open the search field, or close it.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'expanding-search', ref: 'root', role: 'search', ':data-open': "state.open ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'expanding-search-button', ':aria-label': "state.open ? 'Close search' : 'Search'", ':aria-expanded': "state.open ? 'true' : 'false'", '@click': 'controller.toggle()' }),
    el('input', { type: 'search', 'data-slot': 'expanding-search-input', placeholder: 'Search…', 'aria-label': 'Search', ':tabindex': 'state.open ? 0 : -1' }),
  ]),
  demo: { scene: { class: 'scene-bar scene-bar-site', before: '<b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>', after: '<div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>' }, events: { query: '`Searching for “${e.query}”`' } },
})
