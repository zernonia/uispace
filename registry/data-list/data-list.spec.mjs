import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DataList',
  slug: 'data-list',
  description: 'Label and value pairs for details panels, with a copy button on values marked copyable.',
  controller: { create: 'createDataList', from: '@uispace/core/data-list', types: ['DataEntry'] },
  props: [
    { name: 'items', type: 'DataEntry[]', sync: 'setItems' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", sync: 'setOrientation', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      copy: 'Copy a value: pass the row id.',
    },
  },
  mount: 'root',
  template: el('dl', { 'data-slot': 'data-list', ref: 'root', ':data-orientation': 'state.orientation' }, [
    each('row', 'state.rows', 'row.id',
      el('div', { 'data-slot': 'data-list-item' }, [
        el('dt', { 'data-slot': 'data-list-label' }, [text('row.label')]),
        el('dd', { 'data-slot': 'data-list-value', ':data-tone': 'row.tone' }, [
          el('span', {}, [text('row.value')]),
          when('row.copyable', el('button', { type: 'button', 'data-slot': 'data-list-copy', ':aria-label': "row.copied ? 'Copied' : 'Copy ' + row.label", ':data-copied': "row.copied ? '' : undefined", '@click': 'controller.copy(row.id)' }, [
            el('span', { 'data-slot': 'clipboard-icon', 'aria-hidden': 'true' }),
          ])),
        ]),
      ])),
  ]),
  demo: { imports: ['dataEntries'], props: { items: 'dataEntries' } },
})
