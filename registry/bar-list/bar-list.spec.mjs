import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'BarList',
  slug: 'bar-list',
  description: 'Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.',
  controller: { create: 'createBarList', from: '@uispace/core/bar-list', types: ['BarListItem'] },
  props: [
    // Rows in any order: label, value and an optional detail; sorted largest first.
    { name: 'data', type: 'BarListItem[]', sync: 'setData' },
    // How many rows show before "Show all".
    { name: 'limit', type: 'number', sync: 'setLimit', optional: true },
    // The heading over the values column.
    { name: 'valueLabel', type: 'string', sync: 'setValueLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      showAll: 'Show the rows that are folded away.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'bar-list', ref: 'root' }, [
    el('ol', { 'data-slot': 'bar-list-rows', ':aria-label': "'Ranked by ' + state.valueLabel" }, [
      each('r', 'state.rows', 'r.id', el('li', { 'data-slot': 'bar-list-row', '--w': 'r.width', '--i': 'r.index' }, [
        el('span', { 'data-slot': 'bar-list-bar', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'bar-list-label' }, [text('r.label'), when('r.detail', el('small', {}, [text('r.detail')]))]),
        el('span', { 'data-slot': 'bar-list-value' }, [text('r.value'), el('small', {}, [text('r.share')])]),
      ])),
    ]),
    when('state.more', el('button', { type: 'button', 'data-slot': 'bar-list-more', '@click': 'controller.showAll()' }, [text('state.rest')])),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-narrow', before: "<div class=\"scene-chart-head\"><span><small>Top pages</small><b>45,890</b></span><em class=\"scene-delta\">↑ 6.3%</em><span class=\"scene-range\">Last 30 days</span></div>" }, imports: ['topPages'], props: { data: 'topPages', valueLabel: "'views'" } },
})
