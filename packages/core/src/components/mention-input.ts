// Mention input: a message box where @ (or any trigger you give) opens a list at the caret, and a
// pick becomes a chip inside the text. Backspace takes a chip whole. The value is plain text with
// each mention as @[Name](id), so it can be stored and shown again.
import { store } from '../store'

export interface MentionItem { id: string; label: string; hint?: string; image?: string; icon?: string }
export interface MentionTrigger {
  /** The character that opens the list: "@", "/", "#". */
  char: string
  /** What it lists, for screen readers: "People". */
  label: string
  items: MentionItem[]
}
export interface Mention { char: string; id: string; label: string }
type Options = { triggers: MentionTrigger[]; value?: string; placeholder?: string; label?: string; onValueChange?: (e: { value: string; mentions: Mention[] }) => void }

const SHOWN = 6
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function createMentionInput(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let found: { trigger: MentionTrigger; node: Text; from: number; to: number } | null = null
  let active = 0
  let last = options.value ?? ''
  let closedAt = ''
  const s = store({
    placeholder: options.placeholder ?? 'Write a message, @ to mention',
    label: options.label ?? 'Message',
    empty: !(options.value ?? ''),
    open: false,
    listLabel: '',
    items: [] as { id: string; dom: string; label: string; hint: string; image: string; icon: string; active: boolean; i: number }[],
    activeId: undefined as string | undefined,
    x: '0px',
    y: '0px',
    up: false,
  })
  const box = () => root?.querySelector<HTMLElement>('[data-slot="mention-input-field"]') ?? null
  const isChip = (n: Node | null | undefined): n is HTMLElement => n instanceof HTMLElement && n.dataset.slot === 'mention-input-chip'

  const chip = (m: Mention) => {
    const el = document.createElement('span')
    el.dataset.slot = 'mention-input-chip'
    el.dataset.id = m.id
    el.dataset.char = m.char
    el.dataset.label = m.label
    el.contentEditable = 'false'
    el.textContent = `${m.char}${m.label}`
    return el
  }
  const read = () => {
    const mentions: Mention[] = []
    let value = ''
    const walk = (n: Node) => {
      if (n.nodeType === 3) value += n.textContent!.replace(/[\u200b]/g, '').replace(/\u00a0/g, ' ')
      else if (isChip(n)) {
        const m = { char: n.dataset.char!, id: n.dataset.id!, label: n.dataset.label! }
        mentions.push(m)
        value += `${m.char}[${m.label}](${m.id})`
      } else if (n.nodeName === 'BR') value += '\n'
      else {
        if (value && !value.endsWith('\n') && /^(DIV|P)$/.test(n.nodeName) && n !== box()) value += '\n'
        n.childNodes.forEach(walk)
      }
    }
    const el = box()
    if (el) walk(el)
    // A trailing <br> keeps an empty last line open; it isn't text.
    return { value: value.replace(/\n$/, ''), mentions }
  }
  const write = (value: string) => {
    const el = box()
    if (!el) return
    const chars = opts.triggers.map((t) => esc(t.char)).join('|') || '@'
    const parts = document.createDocumentFragment()
    let at = 0
    const text = (t: string) => t.split('\n').forEach((line, i) => { if (i) parts.append(document.createElement('br')); if (line) parts.append(line) })
    for (const m of value.matchAll(new RegExp(`(${chars})\\[([^\\]]+)\\]\\(([^)]+)\\)`, 'g'))) {
      text(value.slice(at, m.index))
      parts.append(chip({ char: m[1], label: m[2], id: m[3] }))
      at = m.index + m[0].length
    }
    text(value.slice(at))
    el.replaceChildren(parts)
    last = value
    s.set({ empty: !value })
  }
  // The list sits in the top layer, so no scroller or card can clip it.
  const lift = () => {
    const list = root?.querySelector<HTMLElement>('[data-slot="mention-input-list"]')
    if (list?.isConnected && !list.matches(':popover-open')) list.showPopover?.()
  }
  const watch = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(lift)
  const onScroll = (e: Event) => { if (found && !(e.target as Element).closest?.('[data-slot="mention-input-list"]')) look() }
  const close = () => { found = null; if (s.getState().open) s.set({ open: false, items: [], activeId: undefined }) }
  const changed = () => {
    const now = read()
    s.set({ empty: !now.value })
    if (now.value === last) return
    last = now.value
    opts.onValueChange?.(now)
  }
  // A trigger and what follows it, right before the caret.
  const look = () => {
    const sel = getSelection()
    const node = sel?.anchorNode
    if (!sel?.isCollapsed || !node || node.nodeType !== 3 || !box()?.contains(node)) return close()
    const text = node.textContent!.slice(0, sel.anchorOffset)
    for (const trigger of opts.triggers) {
      const m = new RegExp(`(^|[\\s\\u00a0(])${esc(trigger.char)}([^\\s\\u00a0${esc(trigger.char)}]*(?: [^\\s\\u00a0]+)?)$`).exec(text)
      if (!m) continue
      const from = m.index + m[1].length
      if (closedAt === text.slice(from)) return close()
      closedAt = ''
      const q = m[2].toLowerCase()
      const hits = trigger.items.filter((x) => x.label.toLowerCase().includes(q) || x.id.toLowerCase().startsWith(q)).sort((a, b) => Number(!a.label.toLowerCase().startsWith(q)) - Number(!b.label.toLowerCase().startsWith(q))).slice(0, SHOWN)
      if (!hits.length) return close()
      const same = found?.trigger === trigger && found.from === from
      found = { trigger, node: node as Text, from, to: sel.anchorOffset }
      active = same ? Math.min(active, hits.length - 1) : 0
      const range = document.createRange()
      range.setStart(node, from)
      range.setEnd(node, Math.min(from + 1, node.textContent!.length))
      const r = range.getBoundingClientRect()
      s.set({
        open: true,
        listLabel: trigger.label,
        x: `${Math.max(8, Math.min(r.left - 8, innerWidth - 264))}px`,
        // Below the line, or above it when there is no room under it.
        up: r.bottom + 260 > innerHeight && r.top > 260,
        y: r.bottom + 260 > innerHeight && r.top > 260 ? `${innerHeight - r.top + 6}px` : `${r.bottom + 6}px`,
        ...rows(hits),
      })
      return
    }
    close()
  }
  const rows = (hits: MentionItem[]) => ({
    items: hits.map((x, i) => ({ id: x.id, dom: `mention-${x.id}`, label: x.label, hint: x.hint ?? '', image: x.image ?? '', icon: x.icon ?? '', active: i === active, i })),
    activeId: `mention-${hits[active]?.id}`,
  })
  const mark = (i: number) => {
    active = i
    const items = s.getState().items.map((x) => ({ ...x, active: x.i === i }))
    s.set({ items, activeId: `mention-${items[i]?.id}` })
    requestAnimationFrame(() => root?.querySelector('[data-slot="mention-input-option"][data-active]')?.scrollIntoView({ block: 'nearest' }))
  }
  const pick = (id: string) => {
    const item = found?.trigger.items.find((x) => x.id === id)
    if (!found || !item) return
    const { node, from, to, trigger } = found
    const range = document.createRange()
    range.setStart(node, from)
    range.setEnd(node, Math.min(to, node.length))
    range.deleteContents()
    const el = chip({ char: trigger.char, id: item.id, label: item.label })
    const space = document.createTextNode('\u00a0')
    range.insertNode(space)
    range.insertNode(el)
    const sel = getSelection()!
    sel.collapse(space, 1)
    box()?.focus()
    close()
    changed()
  }
  const onInput = (e: Event) => { if (e.target === box()) { e.stopPropagation(); changed(); look() } }
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== box() || e.isComposing) return
    const st = s.getState()
    if (st.open) {
      const n = st.items.length
      if (e.key === 'ArrowDown') mark((active + 1) % n)
      else if (e.key === 'ArrowUp') mark((active + n - 1) % n)
      else if (e.key === 'Enter' || e.key === 'Tab') pick(st.items[active].id)
      else if (e.key === 'Escape') {
        closedAt = found ? found.node.textContent!.slice(found.from, found.to) : ''
        close()
      } else return
      e.preventDefault()
      return
    }
    if (e.key === 'Enter') {
      // One line break, the same in every browser.
      e.preventDefault()
      document.execCommand('insertLineBreak')
    }
    if (e.key === 'Backspace') {
      // Right after a chip (or the space it brought), the chip goes whole.
      const sel = getSelection()
      const n = sel?.anchorNode
      if (!sel?.isCollapsed || !n) return
      const before = n === box() ? n.childNodes[sel.anchorOffset - 1] : sel.anchorOffset === 0 ? n.previousSibling : null
      if (isChip(before)) { e.preventDefault(); before.remove(); changed() }
    }
  }
  const onPaste = (e: ClipboardEvent) => {
    if (!box()?.contains(e.target as Node)) return
    // Text only: no styles or markup from elsewhere.
    e.preventDefault()
    document.execCommand('insertText', false, e.clipboardData?.getData('text/plain') ?? '')
  }
  const onSel = () => { if (found && document.activeElement === box()) look() }
  const onBlur = () => setTimeout(() => { if (document.activeElement !== box()) close() }, 120)
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      // Its contents are drawn here, not by the framework: chips and text change as you type.
      const field = box()
      if (field) field.contentEditable = 'true'
      write(opts.value ?? '')
      el?.addEventListener('input', onInput)
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('paste', onPaste)
      el?.addEventListener('focusout', onBlur)
      // The list is pressed, not focused: the caret stays where it was.
      el?.addEventListener('pointerdown', hold)
      document.addEventListener('selectionchange', onSel)
      addEventListener('scroll', onScroll, true)
      if (el) watch?.observe(el, { childList: true, subtree: true })
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange } },
    setTriggers(triggers: MentionTrigger[]) { opts = { ...opts, triggers: triggers ?? [] }; if (root && last) write(last) },
    setValue(value: string | undefined) { opts = { ...opts, value }; if (value !== undefined && value !== last) write(value) },
    setPlaceholder(v: string | undefined) { s.set({ placeholder: v ?? 'Write a message, @ to mention' }) },
    setLabel(v: string | undefined) { s.set({ label: v ?? 'Message' }) },
    /** Put the listed item in the text: pass its id. */
    pick,
    hover(i: number) { if (i !== active) mark(i) },
    destroy() {
      watch?.disconnect()
      removeEventListener('scroll', onScroll, true)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('paste', onPaste)
      root?.removeEventListener('focusout', onBlur)
      root?.removeEventListener('pointerdown', hold)
      document.removeEventListener('selectionchange', onSel)
    },
  }
  function hold(e: PointerEvent) { if ((e.target as Element).closest('[data-slot="mention-input-list"]')) e.preventDefault() }
}
