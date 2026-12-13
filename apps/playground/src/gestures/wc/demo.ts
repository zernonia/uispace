// No framework: plain DOM plus the same three core behaviours.
import { bindSwipeDeck } from '@uispace/core/gestures'
import { bindSheet } from '@uispace/core/gestures'
import { bindDragDismiss } from '@uispace/core/gestures'
import { createLayoutGroup } from '@uispace/core/layout'
import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

const h = (tag: string, attrs: Record<string, any> = {}, ...kids: (Node | string)[]) => {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'style') Object.assign(el.style, v)
    else el.setAttribute(k, v)
  }
  el.append(...kids)
  return el
}

export function mountWc(target: HTMLElement) {
  // Deck
  const history: typeof deckCards = []
  const cardEl = (c: (typeof deckCards)[number]) => h('article', { class: 'dcard', 'data-card': '', 'data-id': c.id, style: { background: c.color } },
    h('span', { class: 'stamp like' }, 'Like'), h('span', { class: 'stamp nope' }, 'Nope'), h('strong', {}, c.title), h('small', {}, c.sub))
  const deckRoot = h('div', { class: 'deck' }, ...deckCards.map(cardEl))
  const undoBtn = h('button', { disabled: '', onclick: () => { const c = history.pop(); if (c) deckRoot.prepend(cardEl(c)); sync() } }, 'Undo')
  const empty = h('p', { class: 'empty' }, 'That’s every trip.')
  const sync = () => {
    undoBtn.toggleAttribute('disabled', !history.length)
    const has = !!deckRoot.querySelector('[data-card]')
    if (!has && !empty.isConnected) deckRoot.append(empty)
    if (has) empty.remove()
  }
  const deck = bindSwipeDeck(deckRoot, { onSwipe: (id) => {
    history.push(deckCards.find((c) => c.id === id)!)
    deckRoot.querySelector(`[data-id="${id}"]`)?.remove()
    sync()
  } })

  // Sheet
  const behind = h('div', { class: 'behind' }, h('b', {}, 'Trips'), ...[1, 2, 3, 4, 5].map(() => h('i')))
  const backdrop = h('div', { class: 'sheet-backdrop' })
  const sheetEl = h('div', { class: 'sheet' }, h('div', { class: 'grip' }), h('strong', {}, 'Kyoto, 6 nights'), h('small', {}, 'Drag, flick or pull past the ends'),
    h('ul', { 'data-sheet-scroll': '', class: 'sheet-list' }, ...sheetRows.map((r) => h('li', {}, r))))
  const snapBtns = snapLabels.map((l, i) => h('button', { 'aria-pressed': String(i === 0), onclick: () => sheet.snapTo(i) }, l))

  // Lightbox
  const lb = h('section', { class: 'panel lb' }, h('h3', {}, 'Lightbox'))
  const group = createLayoutGroup(lb, () => {})
  let unbindPhoto: (() => void) | undefined
  let open: HTMLElement[] = []
  const slots = photos.map((p) => {
    const tile = h('button', { class: 'tile', 'data-layout-id': p.id, 'aria-label': p.title, style: { background: p.color }, onclick: () => show(p) })
    return { p, slot: h('div', { class: 'tile-slot' }, tile), tile }
  })
  lb.append(h('div', { class: 'grid' }, ...slots.map((s) => s.slot)))
  const show = async (p: (typeof photos)[number]) => {
    const s = slots.find((x) => x.p.id === p.id)!
    await group.run(() => {
      s.tile.remove()
      open = [h('div', { class: 'lb-backdrop', onclick: () => hide() }),
        h('div', { class: 'lb-photo', 'data-layout-id': p.id, style: { background: p.color } }, h('span', {}, p.title))]
      lb.append(...open)
    })
    unbindPhoto = bindDragDismiss(open[1], { backdrop: open[0], onDismiss: () => hide() })
  }
  const hide = () => {
    unbindPhoto?.(); unbindPhoto = undefined
    const id = open[1]?.dataset.layoutId
    group.run(() => { open.forEach((e) => e.remove()); open = []; const s = slots.find((x) => x.p.id === id); s?.slot.append(s.tile) })
  }

  target.append(h('div', { class: 'demos' },
    h('section', { class: 'panel' }, h('h3', {}, 'Swipe deck'), deckRoot,
      h('div', { class: 'row' }, h('button', { onclick: () => deck.fling(-1) }, 'Nope'), undoBtn, h('button', { onclick: () => deck.fling(1) }, 'Like'))),
    h('section', { class: 'panel' }, h('h3', {}, 'Bottom sheet'), h('div', { class: 'phone' }, behind, backdrop, sheetEl), h('div', { class: 'row' }, ...snapBtns)),
    lb,
  ))
  const sheet = bindSheet(sheetEl, { snaps: SNAPS, backdrop, behind, onSnap: (i) => snapBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))) })

  return () => { deck.destroy(); sheet.destroy(); group.destroy(); unbindPhoto?.(); target.replaceChildren() }
}
