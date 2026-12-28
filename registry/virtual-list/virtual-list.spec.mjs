import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'VirtualList',
  slug: 'virtual-list',
  description: 'Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.',
  controller: { create: 'createVirtualList', from: '@uispace/core/virtual-list', types: ['VirtualItem'] },
  props: [
    { name: 'items', type: 'VirtualItem[]', sync: 'setItems' },
    // A guess at a row's height, in pixels, until it has been measured.
    { name: 'estimate', type: 'number', sync: 'setEstimate', optional: true },
    // The id of the row to bring to the top.
    { name: 'show', type: 'string', sync: 'setShow', optional: true },
    { name: 'follow', type: 'boolean', sync: 'setFollow', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'endReached', type: '{ count: number }', option: 'onEndReached' }],
  slots: [{ name: 'item', arg: { name: 'item', type: 'VirtualItem' } }],
  agent: { actions: { jump: 'Bring a row into view: pass its id.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'virtual-list', ref: 'root', role: 'region', tabindex: '0', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'virtual-list-rows', role: 'list', '--tall': 'state.height' }, [
      each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'virtual-list-row', role: 'listitem', ':data-id': 'r.id', ':aria-setsize': 'r.size', ':aria-posinset': 'r.at', '--y': 'r.y' }, [
        slot('item', 'r.item', [
          el('div', { 'data-slot': 'virtual-list-line' }, [
            when('r.item.image', el('img', { ':src': "r.item.image ?? ''", alt: '', draggable: 'false', decoding: 'async' })),
            el('div', { 'data-slot': 'virtual-list-words' }, [
              el('span', {}, [el('b', {}, [text("r.item.title ?? ''")]), when('r.item.meta', el('small', {}, [text("r.item.meta ?? ''")]))]),
              when('r.item.text', el('p', {}, [text("r.item.text ?? ''")])),
            ]),
          ]),
        ]),
      ])),
    ]),
  ]),
  demo: {
    imports: ['harbourLog'],
    state: { place: "''" },
    props: { items: 'harbourLog', show: 'place', label: "'Harbour log, ten thousand entries'" },
    controls: [{ label: 'First', set: ['place', "'log-0'"] }, { label: 'Entry 5,000', set: ['place', "'log-4999'"] }, { label: 'Last', set: ['place', "'log-9999'"] }],
  },
})
