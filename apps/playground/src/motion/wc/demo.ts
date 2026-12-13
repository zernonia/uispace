// Plain-DOM demo: no framework, just <ui-motion> and the shared layout group.
import { defineUiMotion, type UiMotion } from '@uispace/web'
import { createLayoutGroup } from '@uispace/core/layout'
import { cards, notesFactory, basics, noteMotion } from '../../shared/data'

defineUiMotion()
const { make: makeNote, initial: initialNotes } = notesFactory()

const h = (tag: string, attrs: Record<string, any> = {}, ...kids: (Node | string)[]) => {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : k === 'style' ? Object.assign(el.style, v) : el.setAttribute(k, v)
  el.append(...kids)
  return el
}
const motion = (props: any, child: HTMLElement) => {
  const m = document.createElement('ui-motion') as UiMotion
  m.props = props
  m.append(child)
  return m
}

export function mountWc(target: HTMLElement) {
  let rotated = false
  const stage = h('div', { class: 'stage' })
  let blob = motion(basics(false), h('div', { class: 'blob' }))
  stage.append(blob)
  const replay = () => { blob.remove(); blob = motion(basics(rotated), h('div', { class: 'blob' })); stage.append(blob) }

  const list = h('ul', { class: 'notes' })
  const note = (n: { id: number; text: string }) => {
    const m = motion(noteMotion, h('li', { class: 'note' }))
    m.firstElementChild!.append(h('span', {}, n.text), h('button', { class: 'x', 'aria-label': 'Dismiss', onclick: () => m.exit() }, '×'))
    return m
  }
  initialNotes().forEach((n) => list.append(note(n)))

  const shared = h('section', { class: 'panel shared' }, h('h3', {}, 'Shared layout'))
  const grid = h('div', { class: 'cards' })
  shared.append(grid)
  const group = createLayoutGroup(shared, () => {})
  const slots = cards.map((c) => {
    const btn = h('button', { class: 'card', 'data-layout-id': c.id, style: { background: c.color }, onclick: () => group.run(() => open(c.id)) }, c.title)
    return { c, slot: h('div', { class: 'slot' }, btn), btn }
  })
  slots.forEach((s) => grid.append(s.slot))
  let sheet: HTMLElement | null = null
  const open = (id: string) => {
    const s = slots.find((x) => x.c.id === id)!
    s.btn.remove()
    sheet = h('div', { class: 'sheet', 'data-layout-id': id, style: { background: s.c.color } },
      h('strong', {}, s.c.title), h('small', {}, s.c.tag), h('p', {}, s.c.body),
      h('button', { class: 'close', onclick: () => group.run(() => close(s)) }, 'Close'))
    shared.append(sheet)
  }
  const close = (s: (typeof slots)[number]) => { sheet?.remove(); sheet = null; s.slot.append(s.btn) }

  target.append(h('div', { class: 'col' },
    h('section', { class: 'panel' }, h('h3', {}, 'Gestures and springs'), stage,
      h('div', { class: 'row' },
        h('button', { onclick: () => { rotated = !rotated; blob.props = basics(rotated) } }, 'Rotate'),
        h('button', { onclick: replay }, 'Replay'))),
    h('section', { class: 'panel' }, h('h3', {}, 'Exit animations'), list,
      h('div', { class: 'row' }, h('button', { onclick: () => list.prepend(note(makeNote())) }, 'Add notification'))),
    shared,
  ))
}
