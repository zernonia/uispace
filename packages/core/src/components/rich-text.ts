// Rich text editor on Tiptap: a quiet toolbar, a bar over the selection, and a menu of blocks when
// you type "/". Tiptap is an optional peer, loaded when an editor first shows.
import type { Editor } from '@tiptap/core'
import { store } from '../store'

type Options = { value?: string; placeholder?: string; label?: string; readonly?: boolean; toolbar?: boolean; onValueChange?: (e: { value: string; text: string; words: number }) => void }
type Block = { id: string; label: string; hint: string; keys: string; words: string }

const BLOCKS: Block[] = [
  { id: 'text', label: 'Text', hint: 'Plain words', keys: '', words: 'paragraph plain' },
  { id: 'h1', label: 'Large heading', hint: 'A chapter', keys: '#', words: 'title h1' },
  { id: 'h2', label: 'Heading', hint: 'A section', keys: '##', words: 'h2' },
  { id: 'h3', label: 'Small heading', hint: 'A part of one', keys: '###', words: 'h3' },
  { id: 'bullet', label: 'List', hint: 'Points, in no order', keys: '-', words: 'bullet unordered' },
  { id: 'number', label: 'Numbered list', hint: 'Steps, in order', keys: '1.', words: 'ordered' },
  { id: 'quote', label: 'Quote', hint: 'Someone else’s words', keys: '>', words: 'blockquote' },
  { id: 'code', label: 'Code', hint: 'Kept exactly as typed', keys: '```', words: 'pre' },
  { id: 'line', label: 'Line', hint: 'A break between parts', keys: '---', words: 'divider rule horizontal' },
]
const MARKS = ['bold', 'italic', 'underline', 'strike', 'code'] as const
export type RichTextMark = (typeof MARKS)[number]

/** Only addresses a page may open; "example.com" becomes https. */
const address = (raw: string) => {
  const t = raw.trim()
  if (!t) return ''
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(t)) return t
  if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(t)) return `mailto:${t}`
  return /^[a-z][a-z0-9+.-]*:/i.test(t) ? '' : `https://${t}`
}

export function createRichText(options: Options) {
  let opts = options
  let root: HTMLElement | undefined, editor: Editor | undefined, gone = false, frame = 0
  let slash: { from: number; query: string } | null = null, at = 0, linking = false, sent = options.value ?? '', shut = -1
  const found = () => { const q = slash?.query.toLowerCase() ?? ''; return BLOCKS.filter((b) => `${b.label} ${b.words}`.toLowerCase().split(' ').some((w) => w.startsWith(q)) || b.label.toLowerCase().includes(q)) }
  const kind = () => {
    if (!editor) return 'text'
    for (const l of [1, 2, 3]) if (editor.isActive('heading', { level: l })) return `h${l}`
    return editor.isActive('bulletList') ? 'bullet' : editor.isActive('orderedList') ? 'number' : editor.isActive('blockquote') ? 'quote' : editor.isActive('codeBlock') ? 'code' : 'text'
  }
  const words = () => editor?.state.doc.textBetween(0, editor.state.doc.content.size, ' ', ' ').trim().split(/\s+/).filter(Boolean).length ?? 0
  const view = () => {
    const k = kind(), on = Object.fromEntries(MARKS.map((m) => [m, !!editor?.isActive(m)])) as Record<RichTextMark, boolean>, w = words(), list = slash ? found() : []
    return {
      label: opts.label ?? 'Text', ready: !!editor, tools: opts.toolbar !== false && !opts.readonly, kind: k, kinds: BLOCKS.filter((b) => b.id !== 'line').map((b) => ({ id: b.id, label: b.label })),
      on, linked: !!editor?.isActive('link'), linking, canUndo: !!editor?.can().undo(), canRedo: !!editor?.can().redo(),
      empty: editor ? editor.isEmpty : !opts.value, placeholder: opts.placeholder ?? 'Write something, or press / for a menu', count: `${w} ${w === 1 ? 'word' : 'words'}`,
      blocks: list.map((b, i) => ({ ...b, active: i === at, dom: `${uid}-${b.id}` })), menu: list.length > 0, option: list.length ? `${uid}-${list[Math.min(at, list.length - 1)].id}` : '',
      bold: on.bold, italic: on.italic, underline: on.underline, strike: on.strike, code: on.code,
    }
  }
  let uid = 'rich-text'
  const s = store(view())
  const q = <T extends HTMLElement>(slot: string) => root?.querySelector<T>(`[data-slot="${slot}"]`) ?? null
  const pop = (el: HTMLElement | null, open: boolean) => { if (!el?.showPopover) return; const is = el.matches(':popover-open'); if (open && !is) el.showPopover(); else if (!open && is) el.hidePopover() }
  /** Puts a card by a place in the text, inside the window. */
  const beside = (el: HTMLElement, r: { left: number; right: number; top: number; bottom: number }, above: boolean) => {
    const w = el.offsetWidth, h = el.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, above ? (r.left + r.right) / 2 - w / 2 : r.left - 8))
    const up = above ? r.top - h - 8 > 8 : r.bottom + h + 14 > innerHeight && r.top - h - 8 > 8
    el.style.left = `${Math.round(x)}px`
    el.style.top = `${Math.round(up ? r.top - h - 8 : r.bottom + 8)}px`
    el.dataset.side = up ? 'top' : 'bottom'
  }
  const place = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      if (!editor || !root) return
      const { from, to, empty } = editor.state.selection, bubble = q('rich-text-bubble'), menu = q('rich-text-menu')
      // The box itself has to be in view: a card never points at text that has scrolled away.
      const box = q('rich-text-page')!.getBoundingClientRect(), a = editor.view.coordsAtPos(from), b = editor.view.coordsAtPos(to), seen = b.bottom > box.top && a.top < box.bottom && b.bottom > 0 && a.top < innerHeight
      const sel = !opts.readonly && seen && (linking || (!empty && !editor.isActive('codeBlock') && editor.view.hasFocus() && editor.state.doc.textBetween(from, to, ' ').trim() !== ''))
      pop(bubble, sel)
      if (bubble && sel) { const line = a.top === b.top; beside(bubble, { left: line ? a.left : box.left + 24, right: line ? b.right : Math.min(box.right - 24, a.left + 320), top: a.top, bottom: b.bottom }, true) }
      const open = s.getState().menu && seen
      pop(menu, open)
      if (menu && open) { const c = editor.view.coordsAtPos(slash!.from); beside(menu, c, false); menu.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' }) }
    })
  }
  const refresh = () => { if (!gone) { s.set(view()); place() } }
  /** "/" at the start of a word opens the menu; what follows filters it. */
  const sniff = () => {
    if (!editor || opts.readonly) return
    const { $from, empty } = editor.state.selection
    const m = empty && !editor.isActive('codeBlock') ? /(?:^|\s)\/([\p{L}\d]{0,16})$/u.exec($from.parent.textBetween(Math.max(0, $from.parentOffset - 18), $from.parentOffset, undefined, '\ufffc')) : null
    const next = m ? { from: $from.pos - m[1].length - 1, query: m[1] } : null
    if (!next) shut = -1
    if (next && next.from === shut) { slash = null; return }
    if (next?.query !== slash?.query) at = 0
    slash = next
  }
  const run = (id: string) => {
    if (!editor) return
    let c = editor.chain().focus()
    if (slash) c = c.deleteRange({ from: slash.from, to: slash.from + slash.query.length + 1 })
    slash = null
    if (id === 'line') { c.setHorizontalRule().run(); return }
    const now = kind()
    // Back to plain words first, so that a list doesn't end up inside a quote.
    if (now === 'bullet') c = c.toggleBulletList()
    else if (now === 'number') c = c.toggleOrderedList()
    else if (now === 'quote') c = c.toggleBlockquote()
    if (id === now || id === 'text') c = c.setParagraph()
    else if (id[0] === 'h') c = c.setHeading({ level: Number(id[1]) as 1 | 2 | 3 })
    else {
      if (now[0] === 'h' || now === 'code') c = c.setParagraph()
      c = id === 'bullet' ? c.toggleBulletList() : id === 'number' ? c.toggleOrderedList() : id === 'quote' ? c.toggleBlockquote() : c.setCodeBlock()
    }
    c.run()
  }
  const api = {
    ...s,
    /** Turn the block at the cursor into text, h1, h2, h3, bullet, number, quote or code, or add a line. */
    block(id: string) { if (BLOCKS.some((b) => b.id === id)) run(id) },
    /** bold, italic, underline, strike or code, on the selection. */
    mark(name: string) { if (editor && (MARKS as readonly string[]).includes(name)) editor.chain().focus().toggleMark(name).run() },
    /** Link the selection; an empty address takes the link away. */
    link(href: string) {
      if (!editor) return
      const to = address(href), c = editor.chain().focus().extendMarkRange('link')
      linking = false
      if (to) c.setLink({ href: to }).run()
      else c.unsetLink().run()
      refresh()
    },
    askLink() {
      if (!editor) return
      linking = true
      refresh()
      requestAnimationFrame(() => requestAnimationFrame(() => { const f = q<HTMLInputElement>('rich-text-address'); if (f) { f.value = (editor!.getAttributes('link').href as string) ?? ''; f.focus({ preventScroll: true }); f.select() } }))
    },
    undo() { editor?.chain().focus().undo().run() },
    redo() { editor?.chain().focus().redo().run() },
    /** Put text or HTML in at the cursor. */
    insert(html: string) { editor?.chain().focus().insertContent(html).run() },
    mount(el?: HTMLElement) {
      root = el
      gone = false
      if (!el) return
      uid = `rich-text-${Math.random().toString(36).slice(2, 8)}`
      void start(el)
      // A press on a tool must not take the selection away.
      const onDown = (e: PointerEvent) => { if ((e.target as Element).closest('[data-slot="rich-text-tool"], [data-slot="rich-text-block"]')) e.preventDefault() }
      const onMouse = (e: MouseEvent) => { if ((e.target as Element).closest('[data-slot="rich-text-tool"], [data-slot="rich-text-block"]')) e.preventDefault() }
      const onKey = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement
        if (t.dataset?.slot === 'rich-text-address') {
          if (e.key === 'Enter') { e.preventDefault(); api.link((t as HTMLInputElement).value) }
          else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); linking = false; editor?.commands.focus(); refresh() }
        } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && t.closest('[data-slot="rich-text-bar"]') && !t.closest('select')) {
          // One Tab stop for the toolbar; the arrows go along it.
          const all = [...t.closest('[data-slot="rich-text-bar"]')!.querySelectorAll<HTMLElement>('select, button:not(:disabled)')], i = all.indexOf(t), to = all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length]
          e.preventDefault()
          to?.focus()
        }
      }
      const onPick = (e: Event) => { const f = e.target as HTMLSelectElement; if (f.dataset?.slot === 'rich-text-kind') { const id = f.value; f.value = kind(); if (id !== kind()) run(id) } }
      const onOut = (e: FocusEvent) => { if (linking && !el.contains(e.relatedTarget as Node | null)) { linking = false; refresh() } }
      const on: [EventTarget, string, (e: never) => void, boolean?][] = [[el, 'pointerdown', onDown], [el, 'mousedown', onMouse], [el, 'keydown', onKey], [el, 'change', onPick], [el, 'focusout', onOut], [window, 'scroll', place, true], [window, 'resize', place]]
      for (const [t, k, f, c] of on) t.addEventListener(k, f as EventListener, c)
      off = () => { for (const [t, k, f, c] of on) t.removeEventListener(k, f as EventListener, c) }
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange } },
    setValue(value?: string) {
      opts = { ...opts, value }
      if (!editor) { sent = value ?? ''; refresh(); return }
      if (value === undefined || value === sent) return
      sent = value
      editor.chain().setMeta('addToHistory', false).setContent(value, { emitUpdate: false }).run()
      refresh()
    },
    setPlaceholder(placeholder?: string) { opts = { ...opts, placeholder }; refresh() },
    setLabel(label?: string) { opts = { ...opts, label }; editor?.view.dom.setAttribute('aria-label', label ?? 'Text'); refresh() },
    setReadonly(readonly?: boolean) { opts = { ...opts, readonly }; editor?.setEditable(!readonly); refresh() },
    setToolbar(toolbar?: boolean) { opts = { ...opts, toolbar }; refresh() },
    destroy() { gone = true; cancelAnimationFrame(frame); off(); off = () => {}; editor?.destroy(); editor = undefined },
  }
  let off = () => {}
  async function start(el: HTMLElement) {
    const [{ Editor }, { default: StarterKit }] = await Promise.all([import('@tiptap/core'), import('@tiptap/starter-kit')])
    const host = q('rich-text-page')
    if (gone || root !== el || !host || editor) return
    editor = new Editor({
      element: host,
      extensions: [StarterKit.configure({ heading: { levels: [1, 2, 3] }, trailingNode: false, link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: 'noopener noreferrer nofollow', target: null } } })],
      content: opts.value ?? '',
      editable: !opts.readonly,
      injectCSS: false,
      editorProps: {
        attributes: { 'data-slot': 'rich-text-content', role: 'textbox', 'aria-multiline': 'true', 'aria-label': opts.label ?? 'Text' },
        handleKeyDown(_, e) {
          const list = slash ? found() : []
          if (list.length) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length; refresh(); return true }
            if (e.key === 'Enter' || e.key === 'Tab') { run(list[Math.min(at, list.length - 1)].id); return true }
            if (e.key === 'Escape') { shut = slash!.from; slash = null; refresh(); return true }
          }
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { api.askLink(); return true }
          return false
        },
      },
      onUpdate({ editor: ed }) { sent = ed.isEmpty ? '' : ed.getHTML(); opts.onValueChange?.({ value: sent, text: ed.getText(), words: words() }) },
      onTransaction() { sniff(); refresh() },
      onFocus: refresh,
      onBlur() { slash = null; refresh() },
    })
    refresh()
    // The menu speaks through the text box: which option the arrows are on.
    s.subscribe(() => { const dom = editor?.view.dom, st = s.getState(); if (!dom) return; if (st.menu) { dom.setAttribute('aria-activedescendant', st.option); dom.setAttribute('aria-controls', `${uid}-menu`) } else { dom.removeAttribute('aria-activedescendant'); dom.removeAttribute('aria-controls') } })
    q('rich-text-menu')?.setAttribute('id', `${uid}-menu`)
  }
  return api
}
