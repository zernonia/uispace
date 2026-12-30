// Data grid: a spreadsheet for your rows. Only the rows on screen are drawn, so ten thousand are as
// quick as ten. Select with the pointer or the arrow keys, type to edit, copy and paste to and from
// Excel or Sheets, sort, resize and pin columns, and undo.
import { define, type Ctx } from '../define'
import { clamp } from '../physics'

export type GridValue = string | number | boolean | null | undefined
export type GridRow = Record<string, GridValue>
export type GridColumn = {
  id: string; label: string; type?: 'text' | 'number' | 'choice' | 'check' | 'date'; width?: number; pinned?: boolean; readonly?: boolean
  options?: string[]; format?: Intl.NumberFormatOptions
  /** Colours for the choices, so a status reads at a glance. */
  colors?: Record<string, string>
}
export type GridChange = { row: string; column: string; from: GridValue; to: GridValue }
type Options = { columns: GridColumn[]; rows: GridRow[]; rowKey?: string; label?: string; height?: number; onRowsChange?: (e: { rows: GridRow[]; changes: GridChange[] }) => void; onSort?: (e: { column: string | null; direction: 'ascending' | 'descending' | null }) => void }

type Cell = { r: number; c: number }
type Local = { rows: GridRow[]; order: number[] | null; sort: { id: string; dir: 1 | -1 } | null; widths: Record<string, number>; pins: Record<string, boolean>; at: Cell | null; to: Cell | null; edit: Cell | null; top: number; tall: number; resizing: string; flash: Record<string, number>; said: string }
const ROW = 36, HEAD = 38, SPARE = 8, SIDE = 46 // the row numbers' width

/** Text as Excel copies it: tabs between cells, lines between rows, quotes round the awkward ones. */
export const toTsv = (cells: string[][]) => cells.map((r) => r.map((c) => (/["\t\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join('\t')).join('\n')
export function fromTsv(text: string): string[][] {
  const out: string[][] = [[]]
  let cell = '', quoted = false
  const t = text.replace(/\r\n?/g, '\n').replace(/\n$/, '')
  for (let i = 0; i < t.length; i++) {
    const ch = t[i]
    if (quoted) { if (ch === '"' && t[i + 1] === '"') { cell += '"'; i++ } else if (ch === '"') quoted = false; else cell += ch }
    else if (ch === '"' && !cell) quoted = true
    else if (ch === '\t' || ch === '\n') { out.at(-1)!.push(cell); cell = ''; if (ch === '\n') out.push([]) }
    else cell += ch
  }
  out.at(-1)!.push(cell)
  return out
}

/** What was typed or pasted, as the column keeps it; undefined when it doesn't fit. */
function read(col: GridColumn, text: string): GridValue {
  const t = text.trim()
  if (col.type === 'check') return /^(true|yes|1|x|✓)$/i.test(t) ? true : /^(false|no|0|)$/i.test(t) ? false : undefined
  if (!t) return col.type === 'number' ? null : ''
  if (col.type === 'number') {
    const neg = /^\(.*\)$|^\s*[^\d(]*-/.test(t)
    const n = Number(t.replace(/[^\d.,]/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(',', '.'))
    return !/\d/.test(t) || Number.isNaN(n) ? undefined : (neg ? -n : n) / (/%\s*$/.test(t) && col.format?.style === 'percent' ? 100 : 1)
  }
  if (col.type === 'choice') return col.options?.find((o) => o.toLowerCase() === t.toLowerCase())
  if (col.type === 'date') { const d = /^\d{4}-\d{2}-\d{2}/.exec(t)?.[0]; return d ?? undefined }
  return text
}

export function createDataGrid(options: Options) {
  let hold!: Ctx<Options, Local>
  // What each edit changed, not the rows as they were: rows that came from outside since then stay.
  const past: GridChange[][] = []
  const future: typeof past = []
  const formats = new Map<string, Intl.NumberFormat>()
  const show = (col: GridColumn, v: GridValue) => {
    if (v === null || v === undefined || v === '') return ''
    if (col.type === 'number') { const k = JSON.stringify(col.format ?? {}); if (!formats.has(k)) formats.set(k, new Intl.NumberFormat('en-US', col.format)); return formats.get(k)!.format(Number(v)) }
    if (col.type === 'date') { const d = new Date(`${v}T00:00:00Z`); return Number.isNaN(+d) ? String(v) : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d) }
    return String(v)
  }
  const plain = (col: GridColumn, v: GridValue) => (v === null || v === undefined ? '' : col.type === 'check' ? (v ? 'TRUE' : 'FALSE') : String(v))
  const colsOf = (p: Options, l: Local) => {
    const all = p.columns.map((c) => ({ ...c, w: l.widths[c.id] ?? c.width ?? (c.type === 'check' ? 72 : c.type === 'number' ? 110 : 150), pin: l.pins[c.id] ?? !!c.pinned }))
    return [...all.filter((c) => c.pin), ...all.filter((c) => !c.pin)]
  }
  const rowAt = (l: Local, r: number) => l.rows[l.order ? l.order[r] : r]
  const keyOf = (p: Options, row: GridRow, i: number) => String(row?.[p.rowKey ?? 'id'] ?? i)
  const range = (l: Local) => {
    if (!l.at) return null
    const b = l.to ?? l.at
    return { r0: Math.min(l.at.r, b.r), r1: Math.max(l.at.r, b.r), c0: Math.min(l.at.c, b.c), c1: Math.max(l.at.c, b.c) }
  }
  const compare = (a: GridValue, b: GridValue) => {
    const [x, y] = [a ?? '', b ?? '']
    if (x === '' || y === '') return x === y ? 0 : x === '' ? 1 : -1
    return typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })
  }
  const view = (p: Options, l: Local) => {
    const cols = colsOf(p, l), n = l.rows.length, sel = range(l)
    let x = 0
    const placed = cols.map((c) => { const left = x; x += c.w; return { ...c, left } })
    const from = clamp(Math.floor(l.top / ROW) - SPARE, 0, Math.max(0, n - 1)), upto = Math.min(n, Math.ceil((l.top + l.tall) / ROW) + SPARE)
    const lastPin = placed.filter((c) => c.pin).at(-1)?.id
    const rows = []
    for (let r = from; r < upto; r++) {
      const row = rowAt(l, r), key = keyOf(p, row, r)
      rows.push({
        id: key, r, y: `${r * ROW}px`, n: String(r + 1), lit: !!sel && r >= sel.r0 && r <= sel.r1, aria: r + 2,
        cells: placed.map((c, ci) => {
          const v = row[c.id], active = l.at?.r === r && l.at.c === ci
          return {
            id: c.id, x: `${c.left + SIDE}px`, w: `${c.w}px`, col: ci + 1, text: c.type === 'check' ? '' : show(c, v), type: c.type ?? 'text', on: !!v, pin: c.pin, last: c.id === lastPin, locked: !!c.readonly,
            active, dom: active && l.at ? 'data-grid-active' : undefined, inside: !!sel && !active && r >= sel.r0 && r <= sel.r1 && ci >= sel.c0 && ci <= sel.c1, tint: c.colors?.[String(v)], flash: l.flash[`${key}/${c.id}`], editing: l.edit?.r === r && l.edit.c === ci,
            aria: c.type === 'check' ? (v ? 'Yes' : 'No') : undefined,
          }
        }),
      })
    }
    // What is selected, added up, the way a spreadsheet tells you.
    let nums = 0, sum = 0, cells = 0
    if (sel && (sel.r0 !== sel.r1 || sel.c0 !== sel.c1)) for (let r = sel.r0; r <= sel.r1; r++) for (let c = sel.c0; c <= sel.c1; c++) { cells++; const v = rowAt(l, r)?.[cols[c].id]; if (typeof v === 'number') { nums++; sum += v } }
    const one = sel && sel.c0 === sel.c1 ? cols[sel.c0] : null
    const f = (v: number) => (one?.type === 'number' ? show(one, v) : new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(v))
    return {
      label: p.label ?? 'Table', height: p.height ? `${p.height}px` : undefined,
      heads: placed.map((c, i) => ({ id: c.id, label: c.label, x: `${c.left + SIDE}px`, w: `${c.w}px`, pin: c.pin, last: c.id === lastPin, sort: (l.sort?.id === c.id ? (l.sort.dir > 0 ? 'ascending' : 'descending') : 'none') as 'ascending' | 'descending' | 'none', type: c.type ?? 'text', col: i + 1, lit: !!sel && i >= sel.c0 && i <= sel.c1, pinLabel: `${c.pin ? 'Unpin' : 'Pin'} ${c.label}`, resizing: l.resizing === c.id })),
      rows, wide: `${x + SIDE}px`, tall: `${n * ROW}px`, rowCount: n + 1, colCount: cols.length, active: l.at ? 'data-grid-active' : undefined,
      count: `${new Intl.NumberFormat('en-US').format(n)} ${n === 1 ? 'row' : 'rows'}`,
      stats: nums > 1 ? [{ id: 'avg', label: 'Average', value: f(sum / nums) }, { id: 'n', label: 'Count', value: String(cells) }, { id: 'sum', label: 'Sum', value: f(sum) }] : cells > 1 ? [{ id: 'n', label: 'Count', value: String(cells) }] : [],
      editor: l.edit ? { kind: cols[l.edit.c].type === 'choice' ? 'choice' : 'input', type: cols[l.edit.c].type === 'date' ? 'date' : 'text', label: `${cols[l.edit.c].label}, row ${l.edit.r + 1}`, x: `${placed[l.edit.c].left + SIDE}px`, y: `${l.edit.r * ROW}px`, w: `${placed[l.edit.c].w}px`, pin: placed[l.edit.c].pin } : null,
      choices: l.edit ? (cols[l.edit.c].options ?? []).map((o) => ({ value: o, label: o })) : [],
      canUndo: past.length > 0, canRedo: future.length > 0, said: l.said,
    }
  }
  const c = define(options, {
    props: ['columns', 'rows', 'rowKey', 'label', 'height'],
    local: { rows: options.rows ?? [], order: null, sort: null, widths: {}, pins: {}, at: null, to: null, edit: null, top: 0, tall: options.height ?? 440, resizing: '', flash: {}, said: '' } as Local,
    view: (p, l) => view({ ...p, columns: p.columns ?? [] }, l),
    actions: (ctx) => {
      hold = ctx
      const order = (rows: GridRow[], sort: Local['sort']) => (sort ? rows.map((_, i) => i).sort((a, b) => compare(rows[a][sort.id], rows[b][sort.id]) * (([rows[a][sort.id], rows[b][sort.id]].some((v) => v === null || v === undefined || v === '')) ? 1 : sort.dir) || a - b) : null)
      const write = (rows: GridRow[], changes: GridChange[], said = '') => { ctx.update({ rows, said }); ctx.emit('rowsChange', { rows, changes }) }
      let tick = 0
      const apply = (edits: { r: number; col: GridColumn; v: GridValue }[]) => {
        const l = ctx.local(), p = ctx.props(), rows = [...l.rows], changes: GridChange[] = [], flash: Record<string, number> = {}
        tick++
        for (const { r, col, v } of edits) {
          const i = l.order ? l.order[r] : r
          if (v === undefined || col.readonly || !rows[i] || rows[i][col.id] === v) continue
          const row = keyOf(p, rows[i], i)
          changes.push({ row, column: col.id, from: rows[i][col.id], to: v })
          rows[i] = { ...rows[i], [col.id]: v }
          flash[`${row}/${col.id}`] = tick
        }
        if (!changes.length) return 0
        past.push(changes)
        if (past.length > 100) past.shift()
        future.length = 0
        ctx.update({ flash: edits.length > 1 ? flash : {} })
        write(rows, changes, changes.length > 1 ? `${changes.length} cells changed` : '')
        return changes.length
      }
      const step = (a: typeof past, b: typeof past, word: string) => {
        const was = a.pop()
        if (!was) return
        const p = ctx.props(), key = p.rowKey ?? 'id', rows = [...ctx.local().rows], at = new Map(rows.map((row, i) => [keyOf(p, row, i), i])), done: GridChange[] = []
        // A paste can reach one cell twice: going back, the first value is the last one written.
        for (const c of word === 'Undone' ? was.map((c) => ({ ...c, from: c.to, to: c.from })).reverse() : was) {
          // An edit to the key itself: the row goes by what is there now.
          const i = at.get(c.column === key ? String(c.from) : c.row)
          // A row that has gone meanwhile has nothing to put back.
          if (i === undefined) continue
          done.push({ ...c, from: rows[i][c.column] })
          rows[i] = { ...rows[i], [c.column]: c.to }
          at.set(keyOf(p, rows[i], i), i)
        }
        b.push(was)
        if (done.length) write(rows, done, word)
        else ctx.update({ said: '' })
      }
      const area = () => { const l = ctx.local(), s = range(l); if (!s) return []; const cols = colsOf(ctx.props(), l), out: { r: number; col: GridColumn }[][] = []; for (let r = s.r0; r <= s.r1; r++) out.push(cols.slice(s.c0, s.c1 + 1).map((col) => ({ r, col }))); return out }
      return {
        /** Sort by a column; again reverses, a third time goes back to the order you gave. */
        sortBy(id: string) {
          const l = ctx.local(), sort = l.sort?.id !== id ? { id, dir: 1 as const } : l.sort.dir > 0 ? { id, dir: -1 as const } : null
          ctx.update({ sort, order: order(l.rows, sort), edit: null })
          ctx.emit('sort', { column: sort?.id ?? null, direction: sort ? (sort.dir > 0 ? 'ascending' : 'descending') : null })
        },
        pin(id: string) {
          const l = ctx.local(), was = colsOf(ctx.props(), l), active = l.at && was[l.at.c].id
          ctx.update({ pins: { ...l.pins, [id]: !was.find((x) => x.id === id)?.pin }, edit: null })
          const now = colsOf(ctx.props(), ctx.local()).findIndex((x) => x.id === active)
          if (l.at) ctx.update({ at: { r: l.at.r, c: now }, to: null })
        },
        /** Set one cell: the row's key, the column's id and the value as text. */
        setCell(row: string, column: string, text: string) {
          const l = ctx.local(), p = ctx.props(), col = p.columns.find((x) => x.id === column), r = l.rows.findIndex((_, i) => keyOf(p, rowAt(l, i), i) === row)
          if (col && r >= 0) apply([{ r, col, v: read(col, String(text)) }])
        },
        undo() { step(past, future, 'Undone') },
        redo() { step(future, past, 'Redone') },
        onRows(rows: GridRow[]) {
          const l = ctx.local(), p = ctx.props(), key = p.rowKey ?? 'id'
          if (rows === l.rows) return
          // The same rows in the same places (an edit handed back) keep their order, so a row doesn't
          // jump away as its sorted column is typed in. Others are sorted afresh.
          const same = rows.length === l.rows.length && rows.every((row, i) => row[key] !== undefined && keyOf(p, row, i) === keyOf(p, l.rows[i], i))
          // Rows with no key are known by their place only: what was undone could land on another row.
          if (!same && rows.some((row) => row[key] === undefined)) past.length = future.length = 0
          ctx.update({ rows, order: same && l.order ? l.order : order(rows, l.sort), edit: null })
        },
        onApply: apply, onArea: area,
      }
    },
    mount(root, ctx, actions) {
      const el = root?.querySelector<HTMLElement>('[data-slot="data-grid-view"]')
      if (!el) return
      const scroller = el
      const colList = () => colsOf(ctx.props(), ctx.local())
      const editor = () => el.querySelector<HTMLInputElement | HTMLSelectElement>('[data-slot="data-grid-editor"]')
      let frame = 0
      const onScroll = () => { frame ||= requestAnimationFrame(() => { frame = 0; const l = ctx.local(); el.toggleAttribute('data-scrolled', scroller.scrollLeft > 0); if (Math.abs(scroller.scrollTop - l.top) >= ROW * (SPARE - 3) || (scroller.scrollTop === 0 && l.top)) ctx.update({ top: scroller.scrollTop }) }) }
      const ro = new ResizeObserver(() => { const t = scroller.clientHeight; if (Math.abs(t - ctx.local().tall) > 1) ctx.update({ tall: t }) })
      ro.observe(scroller)
      const reveal = ({ r, c: ci }: Cell) => {
        const cols = colList(), y = r * ROW, x = cols.slice(0, ci).reduce((s, c) => s + c.w, 0), pins = cols.filter((c) => c.pin).reduce((s, c) => s + c.w, 0)
        if (y < scroller.scrollTop) scroller.scrollTop = y
        else if (y + ROW > scroller.scrollTop + scroller.clientHeight - HEAD) scroller.scrollTop = y + ROW - scroller.clientHeight + HEAD
        if (!cols[ci].pin) {
          if (x - pins < scroller.scrollLeft) scroller.scrollLeft = x - pins
          else if (x + SIDE + cols[ci].w > scroller.scrollLeft + scroller.clientWidth) scroller.scrollLeft = x + SIDE + cols[ci].w - scroller.clientWidth
        }
      }
      const go = (cell: Cell, extend = false) => {
        const l = ctx.local(), next = { r: clamp(cell.r, 0, l.rows.length - 1), c: clamp(cell.c, 0, colList().length - 1) }
        if (!l.rows.length) return
        ctx.update(extend && l.at ? { to: next } : { at: next, to: null })
        reveal(next)
        if (scroller.scrollTop !== l.top) ctx.update({ top: scroller.scrollTop })
      }
      // Keys pressed before the editor is in the page: a quick typist loses none.
      let early: { text: string; end?: { key: string; shift: boolean } } | null = null
      const open = (cell: Cell, text?: string) => {
        const col = colList()[cell.c], l = ctx.local()
        if (!col || col.readonly) return
        if (col.type === 'check') { actions.onApply([{ r: cell.r, col, v: !rowAt(l, cell.r)[col.id] }]); return }
        early = text === undefined ? null : { text }
        ctx.update({ edit: cell, at: cell, to: null })
        requestAnimationFrame(() => {
          const f = editor(), typed = early
          early = null
          if (!f) return
          f.value = typed?.text ?? plain(col, rowAt(ctx.local(), cell.r)[col.id])
          f.focus({ preventScroll: true })
          if (typed?.end) { finish(typed.end.key, typed.end.shift); return }
          if (text === undefined && f instanceof HTMLInputElement && f.type === 'text') f.select()
          // A list opens at once where the browser allows it.
          if (f instanceof HTMLSelectElement) try { f.showPicker?.() } catch { /* it opens on the next press */ }
        })
      }
      const close = (keep: boolean, move?: Cell) => {
        const l = ctx.local(), f = editor(), e = l.edit
        if (!e) return
        const col = colList()[e.c], text = f?.value ?? ''
        ctx.update({ edit: null })
        el.focus({ preventScroll: true })
        if (keep && f && text !== plain(col, rowAt(l, e.r)[col.id])) {
          const v = read(col, text)
          if (v === undefined) { ctx.update({ said: `“${text}” isn’t a ${col.type === 'number' ? 'number' : col.type === 'date' ? 'date' : 'choice here'}` }); el.setAttribute('data-refused', ''); setTimeout(() => el.removeAttribute('data-refused'), 420) }
          else actions.onApply([{ r: e.r, col, v }])
        }
        if (move) go({ r: e.r + move.r, c: e.c + move.c })
      }
      const finish = (key: string, shift: boolean) => close(true, key === 'Tab' ? { r: 0, c: shift ? -1 : 1 } : { r: shift ? -1 : 1, c: 0 })
      const cellOf = (e: Event): Cell | null => {
        const t = (e.target as Element).closest<HTMLElement>('[data-slot="data-grid-cell"]')
        return t ? { r: Number(t.closest<HTMLElement>('[data-r]')!.dataset.r), c: Number(t.ariaColIndex) - 1 } : null
      }
      let drag: { kind: 'cells' | 'width'; id: string; x: number; w: number; pointer: number } | null = null, pointer = { x: 0, y: 0 }, roll = 0
      const under = (): Cell => {
        const r = scroller.getBoundingClientRect(), cols = colList(), pins = cols.filter((c) => c.pin).reduce((s, c) => s + c.w, 0)
        let x = pointer.x - r.left - SIDE
        if (x > pins) x += scroller.scrollLeft
        let c = 0, sum = 0
        for (; c < cols.length - 1; c++) { sum += cols[c].w; if (x < sum) break }
        return { r: Math.floor((pointer.y - r.top - HEAD + scroller.scrollTop) / ROW), c }
      }
      const edges = () => {
        roll = 0
        if (drag?.kind !== 'cells') return
        const r = scroller.getBoundingClientRect()
        const dy = pointer.y > r.bottom - 12 ? 12 : pointer.y < r.top + HEAD ? -12 : 0, dx = pointer.x > r.right - 12 ? 12 : pointer.x < r.left + SIDE ? -12 : 0
        if (dx || dy) { scroller.scrollBy(dx, dy); const u = under(), l = ctx.local(); ctx.update({ to: { r: clamp(u.r, 0, l.rows.length - 1), c: u.c } }) }
        roll = requestAnimationFrame(edges)
      }
      const onDown = (e: PointerEvent) => {
        const t = e.target as Element
        if (e.button || t.closest('[data-slot="data-grid-editor"]')) return
        const handle = t.closest<HTMLElement>('[data-slot="data-grid-resize"]')
        if (handle) {
          e.preventDefault()
          drag = { kind: 'width', id: handle.dataset.id!, x: e.clientX, w: colList().find((c) => c.id === handle.dataset.id)!.w, pointer: e.pointerId }
          el.setPointerCapture(e.pointerId)
          ctx.update({ resizing: drag.id })
          return
        }
        const cell = cellOf(e)
        if (!cell) return
        if (ctx.local().edit) close(true)
        const col = colList()[cell.c]
        if (col.type === 'check' && t.closest('[data-slot="data-grid-check"]')) { go(cell); open(cell); e.preventDefault(); el.focus({ preventScroll: true }); return }
        go(cell, e.shiftKey)
        if (e.pointerType === 'touch') return
        e.preventDefault()
        el.focus({ preventScroll: true })
        drag = { kind: 'cells', id: '', x: 0, w: 0, pointer: e.pointerId }
        pointer = { x: e.clientX, y: e.clientY }
        el.setPointerCapture(e.pointerId)
        roll ||= requestAnimationFrame(edges)
      }
      const onMove = (e: PointerEvent) => {
        if (!drag || e.pointerId !== drag.pointer) return
        if (drag.kind === 'width') { ctx.update({ widths: { ...ctx.local().widths, [drag.id]: Math.round(clamp(drag.w + e.clientX - drag.x, 56, 640)) } }); return }
        pointer = { x: e.clientX, y: e.clientY }
        const l = ctx.local(), u = under(), to = { r: clamp(u.r, 0, l.rows.length - 1), c: u.c }
        if (l.at && (to.r !== (l.to ?? l.at).r || to.c !== (l.to ?? l.at).c)) ctx.update({ to })
      }
      const onUp = () => { if (!drag) return; drag = null; ctx.update({ resizing: '' }) }
      const onDouble = (e: MouseEvent) => {
        const h = (e.target as Element).closest<HTMLElement>('[data-slot="data-grid-resize"]')
        if (h) {
          // As wide as its widest value, by measuring the text.
          const id = h.dataset.id!, col = colList().find((c) => c.id === id)!, x = document.createElement('canvas').getContext('2d')!
          x.font = getComputedStyle(el).font
          const l = ctx.local(), wide = l.rows.slice(0, 2000).reduce((m, r) => Math.max(m, x.measureText(show(col, r[id])).width), x.measureText(col.label).width + 40)
          ctx.update({ widths: { ...l.widths, [id]: Math.round(clamp(wide + (col.colors ? 46 : 28), 56, 480)) } })
          return
        }
        const cell = cellOf(e)
        if (cell && colList()[cell.c].type !== 'check') open(cell)
      }
      const onKey = (e: KeyboardEvent) => {
        const l = ctx.local(), t = e.target as Element, mod = e.ctrlKey || e.metaKey
        if (t.closest('[data-slot="data-grid-editor"]')) {
          if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); finish(e.key, e.shiftKey) }
          else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(false) }
          return
        }
        if (t !== el || !l.rows.length) return
        if (early && l.edit) {
          e.preventDefault()
          if (early.end) return
          if (e.key === 'Enter' || e.key === 'Tab') early.end = { key: e.key, shift: e.shiftKey }
          else if (e.key === 'Backspace') early.text = early.text.slice(0, -1)
          else if (e.key.length === 1 && !mod) early.text += e.key
          return
        }
        const from = (e.shiftKey && l.to) || l.at || { r: 0, c: 0 }, last = { r: l.rows.length - 1, c: colList().length - 1 }, page = Math.max(1, Math.floor((scroller.clientHeight - HEAD) / ROW) - 1)
        if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) actions.redo(); else actions.undo(); return }
        if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); actions.redo(); return }
        if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); ctx.update({ at: { r: 0, c: 0 }, to: last }); return }
        const next = ({
          ArrowUp: { r: mod ? 0 : from.r - 1, c: from.c }, ArrowDown: { r: mod ? last.r : from.r + 1, c: from.c }, ArrowLeft: { r: from.r, c: mod ? 0 : from.c - 1 }, ArrowRight: { r: from.r, c: mod ? last.c : from.c + 1 },
          PageUp: { r: from.r - page, c: from.c }, PageDown: { r: from.r + page, c: from.c }, Home: { r: mod ? 0 : from.r, c: 0 }, End: { r: mod ? last.r : from.r, c: last.c },
        } as Record<string, Cell>)[e.key]
        if (next) { e.preventDefault(); go(l.at ? next : { r: 0, c: 0 }, e.shiftKey); return }
        if (mod || e.altKey || !l.at) return
        if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); open(l.at) }
        else if (e.key === ' ' && colList()[l.at.c].type === 'check') { e.preventDefault(); open(l.at) }
        else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); actions.onApply(actions.onArea().flat().map(({ r, col }) => ({ r, col, v: col.type === 'number' ? null : col.type === 'check' ? false : '' }))) }
        else if (e.key === 'Escape') ctx.update({ to: null })
        else if (e.key.length === 1 && !['choice', 'check'].includes(colList()[l.at.c].type ?? '')) { e.preventDefault(); open(l.at, colList()[l.at.c].type === 'date' ? undefined : e.key) }
      }
      const onFocus = () => { if (!ctx.local().at && ctx.local().rows.length && el.matches(':focus-visible')) go({ r: 0, c: 0 }) }
      const onOut = (e: FocusEvent) => { if ((e.target as Element).closest?.('[data-slot="data-grid-editor"]') && ctx.local().edit && e.relatedTarget !== el) close(true) }
      const onPicked = (e: Event) => { if ((e.target as Element).matches('select[data-slot="data-grid-editor"]')) close(true) }
      const onCopy = (e: ClipboardEvent) => {
        if (document.activeElement !== el || !ctx.local().at) return
        e.preventDefault()
        const l = ctx.local(), cells = actions.onArea()
        e.clipboardData?.setData('text/plain', toTsv(cells.map((r) => r.map(({ r: i, col }) => plain(col, rowAt(l, i)[col.id])))))
        const n = cells.length * (cells[0]?.length ?? 0)
        ctx.update({ said: `${n} ${n === 1 ? 'cell' : 'cells'} copied` })
        if (e.type === 'cut') actions.onApply(cells.flat().map(({ r, col }) => ({ r, col, v: col.type === 'number' ? null : col.type === 'check' ? false : '' })))
      }
      const onPaste = (e: ClipboardEvent) => {
        const l = ctx.local(), text = e.clipboardData?.getData('text/plain')
        if (document.activeElement !== el || !l.at || !text) return
        e.preventDefault()
        const s = range(l)!, cols = colList(), got = fromTsv(text)
        // One value fills the whole selection; a block starts at its corner.
        const fill = got.length === 1 && got[0].length === 1, tall = fill ? s.r1 - s.r0 + 1 : got.length, wide = fill ? s.c1 - s.c0 + 1 : Math.max(...got.map((r) => r.length))
        const edits = []
        for (let r = 0; r < tall && s.r0 + r < l.rows.length; r++) for (let ci = 0; ci < wide && s.c0 + ci < cols.length; ci++) { const v = fill ? got[0][0] : got[r][ci]; if (v !== undefined) edits.push({ r: s.r0 + r, col: cols[s.c0 + ci], v: read(cols[s.c0 + ci], v) }) }
        const bad = edits.filter((x) => x.v === undefined && !x.col.readonly).length, n = actions.onApply(edits)
        ctx.update({ at: { r: s.r0, c: s.c0 }, to: { r: Math.min(l.rows.length - 1, s.r0 + tall - 1), c: Math.min(cols.length - 1, s.c0 + wide - 1) }, said: `${n} ${n === 1 ? 'cell' : 'cells'} pasted${bad ? `, ${bad} didn’t fit` : ''}` })
      }
      const on: [EventTarget, string, (e: never) => void][] = [[scroller, 'scroll', onScroll], [el, 'pointerdown', onDown], [el, 'pointermove', onMove], [el, 'pointerup', onUp], [el, 'pointercancel', onUp], [el, 'dblclick', onDouble], [el, 'keydown', onKey], [el, 'focus', onFocus], [el, 'focusout', onOut], [el, 'change', onPicked], [document, 'copy', onCopy], [document, 'cut', onCopy], [document, 'paste', onPaste]]
      for (const [t, k, f] of on) t.addEventListener(k, f as EventListener)
      return () => { cancelAnimationFrame(frame); cancelAnimationFrame(roll); ro.disconnect(); for (const [t, k, f] of on) t.removeEventListener(k, f as EventListener) }
    },
  })
  return { ...c, setRows(rows: GridRow[]) { c.setOptions({ rows }); if (hold) c.onRows(rows ?? []) } }
}
