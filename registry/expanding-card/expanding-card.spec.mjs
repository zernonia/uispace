import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

const words = (x) => [when(`${x}.eyebrow`, el('small', {}, [text(`${x}.eyebrow ?? ''`)])), el('b', {}, [text(`${x}.title`)]), when(`${x}.text`, el('span', {}, [text(`${x}.text ?? ''`)]))]

export default defineComponent({
  name: 'ExpandingCard',
  slug: 'expanding-card',
  description: 'Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.',
  // flush: opening measures the open card right after it renders.
  controller: { create: 'createExpandingCard', from: '@uispace/core/expanding-card', types: ['ExpandingItem'], flush: true },
  props: [
    { name: 'items', type: 'ExpandingItem[]', sync: 'setItems' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'openChange', type: '{ item: ExpandingItem; open: boolean }', option: 'onOpenChange' }],
  // What the open card says under its picture.
  slots: [{ name: 'detail', arg: { name: 'item', type: 'ExpandingItem' } }],
  agent: { actions: { open: 'Open one card: pass its id.', close: 'Close the open card.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'expanding-card', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    each('x', 'state.items', 'x.id', el('button', { type: 'button', 'data-slot': 'expanding-card-tile', ':data-id': 'x.id', 'aria-haspopup': 'dialog', '--tint': "x.color ?? ''", '@click': 'controller.open(x.id)' }, [
      el('img', { ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' }),
      el('span', { 'data-slot': 'expanding-card-words' }, words('x')),
    ])),
    when('state.isOpen && state.current', el('div', { 'data-slot': 'expanding-card-overlay', role: 'dialog', 'aria-modal': 'true', ':aria-label': "state.current?.title ?? ''" }, [
      el('div', { 'data-slot': 'expanding-card-backdrop', 'aria-hidden': 'true', '@click': 'controller.close()' }),
      el('article', { 'data-slot': 'expanding-card-open' }, [
        el('div', { 'data-slot': 'expanding-card-hero', '--tint': "state.current?.color ?? ''" }, [
          el('img', { ':src': "state.current?.image ?? ''", ':alt': "state.current?.alt ?? ''", draggable: 'false' }),
          el('span', { 'data-slot': 'expanding-card-words' }, words('state.current!')),
        ]),
        el('div', { 'data-slot': 'expanding-card-more' }, [
          slot('detail', 'state.current!', [each('line', '(state.current?.body ?? [])', 'line', el('p', {}, [text('line')]))]),
        ]),
        el('button', { type: 'button', 'data-slot': 'expanding-card-close', 'aria-label': 'Close', '@click': 'controller.close()' }, [el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, [el('path', { d: 'm4 4 8 8M12 4l-8 8' })])]),
      ]),
    ])),
  ]),
  demo: { imports: ['dayTrips'], props: { items: 'dayTrips', label: "'Day trips'" }, events: { openChange: '`${e.open ? "Opened" : "Closed"} ${e.item.title}`' } },
})
