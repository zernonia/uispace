// Filter builder: rules joined by and / or, in groups as deep as you need. Each field brings its
// own operators and its own kind of value. `matchFilter` runs a filter over your own rows.
import { store } from '../store'

export interface FilterField { id: string; label: string; type: 'text' | 'number' | 'date' | 'choice' | 'yesno'; options?: { value: string; label: string }[] }
export interface FilterRule { id: string; field: string; op: string; value: string }
export interface FilterGroup { id: string; join: 'and' | 'or'; rules: (FilterRule | FilterGroup)[] }
type Options = { fields: FilterField[]; value?: FilterGroup; depth?: number; onValueChange?: (e: { value: FilterGroup; count: number }) => void }

const OPS: Record<FilterField['type'], [string, string][]> = {
  text: [['contains', 'contains'], ['not-contains', 'doesn’t contain'], ['is', 'is'], ['starts', 'starts with'], ['empty', 'is empty']],
  number: [['is', 'is'], ['more', 'is more than'], ['less', 'is less than'], ['empty', 'is empty']],
  date: [['before', 'is before'], ['after', 'is after'], ['is', 'is on'], ['empty', 'is empty']],
  choice: [['is', 'is'], ['is-not', 'is not'], ['empty', 'is empty']],
  yesno: [['yes', 'is on'], ['no', 'is off']],
}
const BARE = /* @__PURE__ */ new Set(['empty', 'yes', 'no'])
const isGroup = (r: FilterRule | FilterGroup): r is FilterGroup => 'rules' in r

/** Whether a row passes a filter. A rule still waiting for its value lets every row through. */
export function matchFilter(row: Record<string, unknown>, group: FilterGroup, fields: FilterField[] = []): boolean {
  const test = (r: FilterRule | FilterGroup): boolean => {
    if (isGroup(r)) return matchFilter(row, r, fields)
    const got = row[r.field]
    const none = got === undefined || got === null || got === ''
    if (r.op === 'empty') return none
    if (r.op === 'yes') return !!got
    if (r.op === 'no') return !got
    if (r.value === '') return true
    const type = fields.find((f) => f.id === r.field)?.type
    if (type === 'number' || (type === undefined && typeof got === 'number')) {
      const [a, b] = [Number(got), Number(r.value)]
      return !none && (r.op === 'more' ? a > b : r.op === 'less' ? a < b : a === b)
    }
    const [a, b] = [String(got ?? '').toLowerCase(), r.value.toLowerCase()]
    if (type === 'date') return !none && (r.op === 'before' ? a.slice(0, 10) < b : r.op === 'after' ? a.slice(0, 10) > b : a.slice(0, 10) === b)
    return r.op === 'contains' ? a.includes(b) : r.op === 'not-contains' ? !a.includes(b) : r.op === 'starts' ? a.startsWith(b) : r.op === 'is-not' ? a !== b : a === b
  }
  return !group.rules.length || (group.join === 'or' ? group.rules.some(test) : group.rules.every(test))
}

export function createFilterBuilder(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let watch: MutationObserver | undefined
  let n = 0
  const id = (p: string) => `${p}-new-${++n}`
  let value: FilterGroup = options.value ?? { id: 'root', join: 'and', rules: [] }
  const field = (fid: string) => opts.fields.find((f) => f.id === fid)
  const start = (f: FilterField | undefined) => ({ op: OPS[f?.type ?? 'text'][0][0], value: f?.type === 'choice' ? (f.options?.[0]?.value ?? '') : '' })
  const count = (g: FilterGroup): number => g.rules.reduce((k, r) => k + (isGroup(r) ? count(r) : 1), 0)
  const view = () => {
    // The tree, flattened: one row a rule or a group, each knowing how deep it sits.
    const rows: ReturnType<typeof row>[] = []
    const row = (r: FilterRule | FilterGroup, parent: FilterGroup, i: number, depth: number) => {
      const g = isGroup(r)
      const f = g ? undefined : field(r.field)
      const ops = OPS[f?.type ?? 'text']
      return {
        id: r.id,
        group: g,
        depth,
        // Groups draw as boxes round their rows: how many boxes a row is in, and which open and
        // close on it.
        level: depth + (g ? 1 : 0),
        start: undefined as string | undefined,
        end: undefined as string | undefined,
        // Where / and / or before each row; the second one is the switch for its group.
        lead: i === 0 ? 'Where' : parent.join,
        joinId: parent.id,
        canJoin: i === 1,
        deep: g && depth + 1 < (opts.depth ?? 3) - 1,
        field: g ? '' : r.field,
        op: g ? '' : r.op,
        value: g ? '' : r.value,
        name: g ? (!r.rules.length ? 'An empty group' : r.join === 'or' ? 'Any of these' : 'All of these') : (f?.label ?? ''),
        joinLabel: `Joined by ${parent.join}. Switch`,
        removeLabel: g ? 'Remove group' : `Remove rule: ${f?.label ?? ''}`,
        ops: g ? [] : ops.map(([v, label]) => ({ value: v, label })),
        kind: g || BARE.has(r.op) ? '' : f?.type === 'choice' ? 'choice' : 'input',
        input: f?.type === 'number' ? 'number' : f?.type === 'date' ? 'date' : 'text',
        choices: f?.options ?? [],
      }
    }
    const walk = (g: FilterGroup, depth: number) => g.rules.forEach((r, i) => { rows.push(row(r, g, i, depth)); if (isGroup(r)) walk(r, depth + 1) })
    walk(value, 0)
    rows.forEach((r, i) => {
      const next = rows[i + 1]?.depth ?? 0
      if (r.group && r.depth < 2) r.start = String(r.depth + 1)
      if (r.level > 0 && next < r.level) r.end = next === 0 ? (r.level > 1 ? 'all' : '1') : '2'
    })
    const total = count(value)
    return { rows, fields: opts.fields.map((f) => ({ value: f.id, label: f.label })), empty: !value.rules.length, canGroup: (opts.depth ?? 3) > 1, total, summary: total ? `${total} rule${total === 1 ? '' : 's'}` : 'No rules' }
  }
  const s = store(view())
  const map = (g: FilterGroup, gid: string, f: (g: FilterGroup) => FilterGroup): FilterGroup => {
    const next = { ...g, rules: g.rules.map((r) => (isGroup(r) ? map(r, gid, f) : r)) }
    return g.id === gid ? f(next) : next
  }
  const every = (g: FilterGroup, f: (r: FilterRule | FilterGroup) => FilterRule | FilterGroup | null): FilterGroup => ({ ...g, rules: g.rules.flatMap((r) => { const x = f(r); return x ? [isGroup(x) ? every(x, f) : x] : [] }) })
  const change = (next: FilterGroup) => {
    value = next
    s.set(view())
    opts.onValueChange?.({ value, count: count(value) })
  }
  // Selects and inputs show the state, without fighting someone who is typing.
  const sync = () => root?.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-part]').forEach((f) => {
    const want = f.dataset.value ?? ''
    if (f.value !== want && (document.activeElement !== f || f.tagName === 'SELECT')) f.value = want
  })
  const onChange = (e: Event) => {
    const f = e.target as HTMLInputElement
    const part = f.dataset?.part
    const rid = f.dataset?.rule
    if (!part || !rid) return
    e.stopPropagation()
    if (e.type === 'change' && f.tagName !== 'SELECT') return
    if (e.type === 'input' && f.tagName === 'SELECT') return
    change(every(value, (r) => {
      if (r.id !== rid || isGroup(r)) return r
      if (part === 'field') return { ...r, field: f.value, ...(field(f.value)?.type === field(r.field)?.type && field(f.value)?.type !== 'choice' ? {} : start(field(f.value))) }
      return { ...r, [part]: f.value }
    }))
  }
  const focusRule = (rid: string) => requestAnimationFrame(() => requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-rule="${CSS.escape(rid)}"][data-part="field"]`)?.focus()))
  const blank = (): FilterRule => ({ id: id('rule'), field: opts.fields[0]?.id ?? '', ...start(opts.fields[0]) })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('change', onChange)
      el?.addEventListener('input', onChange)
      watch = new MutationObserver(sync)
      if (el) watch.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-value'] })
      sync()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange } },
    setFields(fields: FilterField[]) { opts = { ...opts, fields: fields ?? [] }; s.set(view()) },
    setDepth(depth: number | undefined) { opts = { ...opts, depth }; s.set(view()) },
    setValue(next: FilterGroup | undefined) { if (next && next !== value) { value = next; s.set(view()) } },
    /** Add a rule to a group: pass the group's id ("root" for the outside one). */
    addRule(gid: string) {
      const r = blank()
      change(map(value, gid === 'root' ? value.id : gid, (g) => ({ ...g, rules: [...g.rules, r] })))
      focusRule(r.id)
    },
    /** Add a group inside a group, with a first rule in it. */
    addGroup(gid: string) {
      const r = blank()
      change(map(value, gid === 'root' ? value.id : gid, (g) => ({ ...g, rules: [...g.rules, { id: id('group'), join: g.join === 'and' ? 'or' : 'and', rules: [r] }] })))
      focusRule(r.id)
    },
    /** Remove a rule, or a group with everything in it. */
    remove(rid: string) {
      const at = s.getState().rows.findIndex((r) => r.id === rid)
      change(every(value, (r) => (r.id === rid ? null : r)))
      requestAnimationFrame(() => {
        const left = root?.querySelectorAll<HTMLElement>('[data-slot="filter-builder-remove"]')
        ;(left?.[Math.min(at, left.length - 1)] ?? root?.querySelector<HTMLElement>('[data-slot="filter-builder-add"]'))?.focus()
      })
    },
    /** Switch a group between "and" and "or". */
    toggleJoin(gid: string) { change(map(value, gid, (g) => ({ ...g, join: g.join === 'and' ? 'or' : 'and' }))) },
    clear() { change({ ...value, rules: [] }) },
    destroy() {
      watch?.disconnect()
      root?.removeEventListener('change', onChange)
      root?.removeEventListener('input', onChange)
    },
  }
}
