// One stylesheet per page. The site's styles are the whole theme (every component's), the demos'
// and its own: 1.5 MB, of which a page uses a few per cent, and no page can draw before its
// stylesheet is here. After the build, each page gets the rules it could use, in the order they
// had, so whatever won before still wins.
//
// "Could use" is read from text, never from what matches on the page at that moment: a rule stays
// when every class, id and data-slot it asks for is named somewhere in the page's HTML, in the
// site's own script, or in the modules of a demo the page mounts (all six frameworks, down through
// the generated component and its controller). States and elements never drop a rule. Keeping one
// too many costs a few bytes; `node scripts/check-page-css.mjs` looks for one too few.
import { existsSync, readFileSync } from 'node:fs'
import postcss, { type AtRule, type ChildNode, type Container, type Root, type Rule } from 'postcss'

/** A branch of a selector: the names it needs, and lists of which any one branch will do. */
type Need = { all: string[]; any: Need[][] }

const splitTop = (s: string, by: string) => {
  const out: string[] = []
  let depth = 0, quote = '', from = 0
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = '' }
    else if (c === '"' || c === "'") quote = c
    else if (c === '\\') i++
    else if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (c === by && !depth) { out.push(s.slice(from, i)); from = i + 1 }
  }
  out.push(s.slice(from))
  return out
}
const closing = (s: string, open: number) => {
  let depth = 0, quote = ''
  for (let i = open; i < s.length; i++) {
    const c = s[i]
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = '' }
    else if (c === '"' || c === "'") quote = c
    else if (c === '(') depth++
    else if (c === ')' && !--depth) return i
  }
  return s.length
}
const NAMED = /^\[data-(?:slot|part|block|page)(=|\^=|~=)["']?([\w-]+)["']?(?:\s*[is])?\]/
function branch(s: string): Need {
  const need: Need = { all: [], any: [] }
  for (let i = 0; i < s.length; ) {
    const rest = s.slice(i)
    const fn = /^:(is|where|has|not|host|host-context|nth-child|nth-last-child|[\w-]+)\(/.exec(rest)
    if (fn) {
      const end = closing(s, i + fn[0].length - 1)
      if (fn[1] === 'is' || fn[1] === 'where' || fn[1] === 'has') need.any.push(list(s.slice(i + fn[0].length, end)))
      i = end + 1
      continue
    }
    const attr = NAMED.exec(rest)
    if (attr) { if (attr[1] !== '^=') need.all.push(attr[2]); i += attr[0].length; continue }
    // The loaders are one component with a name each.
    if (rest.startsWith('[data-loader')) need.all.push('data-loader')
    if (s[i] === '[') { i += rest.indexOf(']') + 1 || rest.length; continue }
    const name = /^[.#]((?:[\w-]|\\.)+)/.exec(rest)
    if (name) { need.all.push(name[1].replace(/\\/g, '')); i += name[0].length; continue }
    i++
  }
  return need
}
const list = (s: string) => splitTop(s, ',').map(branch)

/** Roughly how much a selector weighs, enough to tell equal branches from unequal ones. */
const weight = (s: string): number => {
  let w = 0
  for (let i = 0; i < s.length; ) {
    const rest = s.slice(i)
    const fn = /^:(?!:)([\w-]+)\(/.exec(rest)
    if (fn) {
      const end = closing(s, i + fn[0].length - 1)
      if (/^(is|not|has)$/.test(fn[1])) w += Math.max(...splitTop(s.slice(i + fn[0].length, end), ',').map(weight))
      else if (fn[1] !== 'where') w += 100
      i = end + 1
      continue
    }
    const m = /^(?:#(?:[\w-]|\\.)+|\.(?:[\w-]|\\.)+|\[(?:"[^"]*"|'[^']*'|[^\]])*\]|::?[\w-]+|[a-zA-Z][\w-]*)/.exec(rest)
    if (!m) { i++; continue }
    w += m[0][0] === '#' ? 10000 : /^::|^[a-zA-Z]/.test(m[0]) ? 1 : 100
    i += m[0].length
  }
  return w
}
/** A selector without the branches a page can't match, weighing the same as before. */
function trim(s: string, ok: (need: Need[]) => boolean, top = true): string {
  const parts = splitTop(s, ',')
  const kept = parts.filter((p) => ok([branch(p)]))
  const inner = (p: string) => {
    let out = ''
    for (let i = 0; i < p.length; ) {
      const fn = /^:(is|where)\(/.exec(p.slice(i))
      if (!fn) { out += p[i++]; continue }
      const from = i + fn[0].length, end = closing(p, from - 1), was = p.slice(from, end)
      let now = trim(was, ok, false)
      // :is() weighs as much as its heaviest branch, matched or not: that one stays.
      const heavy = splitTop(was, ',').sort((a, b) => weight(b) - weight(a))[0]
      if (fn[1] === 'is' && Math.max(...splitTop(now, ',').map(weight)) < weight(heavy)) now += `,${heavy}`
      out += `${fn[0]}${now})`
      i = end + 1
    }
    return out
  }
  return (kept.length || top ? kept : parts).map(inner).join(',')
}

type Node = { css: string; need?: Need[]; open?: string; kids?: Node[]; frames?: string; uses?: string[] }
const animations = (css: string) => [...css.matchAll(/animation(?:-name)?\s*:([^;}]+)/g)].flatMap((m) => m[1].match(/[\w-]+/g) ?? [])
function compile(nodes: ChildNode[]): Node[] {
  return nodes.filter((n) => n.type !== 'comment').map((n) => {
    if (n.type === 'decl') return { css: `${n.toString()};`, uses: animations(n.toString()) }
    const box = n as Rule | AtRule
    if (n.type === 'atrule' && /keyframes$/.test(n.name)) return { css: n.toString(), frames: n.params }
    if (!box.nodes) return { css: `${n.toString()};` }
    if (n.type === 'atrule' && !/^(layer|media|supports|container|scope|starting-style)$/.test(n.name)) return { css: n.toString() }
    const open = n.type === 'rule' ? n.selector : `@${(n as AtRule).name} ${(n as AtRule).params}`
    return { css: '', open, need: n.type === 'rule' ? list(n.selector) : undefined, kids: compile((box as Container).nodes as ChildNode[]) }
  })
}

export function pageCss(css: string) {
  const root: Root = postcss.parse(css)
  const nodes = compile(root.nodes)
  /** The rules a page naming `words`, and showing the components `owners`, could use. */
  return (words: Set<string>, owners: string[]) => {
    const known = new Map<string, boolean>()
    const has = (t: string) => {
      let v = known.get(t)
      if (v === undefined) known.set(t, (v = words.has(t) || owners.some((o) => t === o || t.startsWith(`${o}-`))))
      return v
    }
    const ok = (need: Need[]): boolean => need.some((n) => n.all.every(has) && n.any.every(ok))
    const played = new Set<string>()
    const print = (list: Node[]): (string | { frames: string; css: string })[] => list.flatMap((n) => {
      if (n.frames) return [{ frames: n.frames, css: n.css }]
      if (!n.kids) { n.uses?.forEach((u) => played.add(u)); return [n.css] }
      if (n.need && !ok(n.need)) return []
      const inner = print(n.kids)
      return inner.length ? [`${n.need ? trim(n.open!, ok) : n.open}{`, ...inner, '}'] : []
    })
    const out = print(nodes)
    // An animation can also be named in a script, or handed on in a variable.
    return out.map((x) => (typeof x === 'string' ? x : played.has(x.frames) || has(x.frames) || out.some((y) => typeof y === 'string' && y.startsWith('--') && y.includes(x.frames)) ? x.css : '')).join('')
  }
}

/** Every word in some code or HTML, and dataset.fooBar as foo-bar. */
export function wordsOf(text: string, into = new Set<string>()) {
  for (const w of text.match(/[A-Za-z_][\w-]*/g) ?? []) into.add(w)
  return into
}

/** The names in some HTML that a stylesheet can ask for: not its words, nor where its links go. */
export function namesOf(html: string, into = new Set<string>()) {
  // UI SDK's elements name their part themselves when they start: <ui-select-item> is a select-item.
  for (const [, part] of html.matchAll(/<ui-([\w-]+)/g)) into.add(part)
  for (const [, name, value] of html.matchAll(/\s([a-z][\w-]*)(?:="([^"]*)")?(?=[\s>/])/g)) {
    into.add(name)
    if (value && (name === 'class' || name === 'id' || (name.startsWith('data-') && !/^data-(search|copy-text|hq-event)$/.test(name))) && value.length < 400) wordsOf(value, into)
  }
  return into
}

const FWS: [string, string][] = [['react', 'tsx'], ['vue', 'vue'], ['svelte', 'svelte'], ['solid', 'tsx'], ['angular', 'ts'], ['web', 'ts']]
/** Reads a demo's modules: its own file in each framework, and all it imports from this repo. */
export function demoReader(repo: string, info: (id: string) => { code: string | null; importedIds: readonly string[]; dynamicallyImportedIds?: readonly string[] } | null) {
  const files = new Map<string, { words: Set<string>; prims: string[]; next: string[] }>()
  const read = (id: string) => {
    let f = files.get(id)
    if (f) return f
    f = { words: new Set(), prims: [], next: [] }
    files.set(id, f)
    const path = id.split('?')[0].replace(/^\0/, '')
    // Libraries that draw their own markup, with classes of their own.
    if (/\/node_modules\/(maplibre-gl|@tiptap\/[\w-]+|prosemirror-[\w-]+|pdfjs-dist)\//.test(path) && existsSync(path)) {
      wordsOf(readFileSync(path, 'utf8'), f.words)
      if (path.includes('/maplibre-gl/')) f.prims.push('maplibregl')
      return f
    }
    if (/\/node_modules\//.test(path) || !path.startsWith(repo) || !existsSync(path)) return f
    // Demo data is prose and photographs: it names no parts, but its words would match some.
    if (/\/animated\/(items|maps-data|photos|routes|picked)[\w-]*\.\w+$/.test(path)) return f
    const source = readFileSync(path, 'utf8')
    wordsOf(source, f.words)
    f.prims = [...source.matchAll(/@ui-sdk\/\w+\/([\w-]+)/g)].map((m) => m[1])
    const m = info(id)
    f.next = [...(m?.importedIds ?? []), ...(m?.dynamicallyImportedIds ?? [])]
    return f
  }
  const memo = new Map<string, { words: Set<string>; owners: Set<string> }>()
  const closure = (roots: string[]) => {
    const words = new Set<string>(), owners = new Set<string>(), seen = new Set<string>()
    const walk = (id: string) => {
      if (seen.has(id)) return
      seen.add(id)
      const f = read(id)
      f.words.forEach((w) => words.add(w))
      f.prims.forEach((p) => owners.add(p))
      const own = /\/registry\/generated\/\w+\/([\w-]+)\.\w+$/.exec(id.split('?')[0])
      if (own) owners.add(own[1])
      f.next.forEach(walk)
    }
    roots.forEach(walk)
    return { words, owners }
  }
  return {
    closure,
    demo(id: string) {
      let d = memo.get(id)
      if (!d) {
        d = closure(FWS.flatMap(([fw, ext]) => [`${repo}apps/playground/src/animated/${fw}/${id}.${ext}`, `${repo}apps/playground/src/components/${fw}/${id}.${ext}`]).filter(existsSync))
        d.owners.add(id.split('--')[0])
        memo.set(id, d)
      }
      return d
    },
  }
}
