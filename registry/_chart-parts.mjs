// Pieces the chart specs share: a legend of series toggles and a tooltip listing values.
import { el, text, each } from './spec.mjs'

export const legend = (slug) =>
  el('div', { 'data-slot': `${slug}-legend`, role: 'group', 'aria-label': 'Series' }, [
    each('l', 'state.legend', 'l.id', el('button', { type: 'button', 'data-slot': `${slug}-legend-item`, ':aria-pressed': "l.on ? 'true' : 'false'", '--c': 'l.color', '@click': 'controller.toggle(l.id)' }, [
      el('span', { 'data-slot': `${slug}-swatch`, 'aria-hidden': 'true' }),
      text('l.label'),
    ])),
  ])

export const tipRows = (slug) =>
  each('r', '(state.tip?.rows ?? [])', 'r.id', el('p', { 'data-slot': `${slug}-tip-row`, '--c': 'r.color' }, [
    el('i', { 'aria-hidden': 'true' }),
    el('span', {}, [text('r.label')]),
    el('b', {}, [text('r.value')]),
  ]))
