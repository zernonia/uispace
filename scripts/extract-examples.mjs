// Copies the first example of every UI SDK component doc, in each of the six
// frameworks, into apps/playground/src/components/<framework>/<component>.<ext>.
// UI SDK (MIT, vercel-labs/ui) ships the same example per framework; the gallery
// renders all of them under @uiverse/theme so one stylesheet is checked everywhere.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pg = join(root, 'apps/playground')
const out = join(pg, 'src/components')
const ext = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

// The example shown for each component: its first one, or a richer one named here (same name
// in every framework), so the gallery shows a component doing something rather than idling.
const PREFER = {
  autocomplete: 'inline', button: 'pending', calendar: 'range', carousel: 'thumbnails', checkbox: 'group-parent',
  combobox: 'multiple', 'date-input': 'field', label: 'switch', listbox: 'icons',
  meter: 'value-label', 'number-input': 'scrub', 'password-input': 'new-password', popover: 'form', progress: 'value-label',
  radio: 'choice-card', rating: 'half-stars', 'scroll-area': 'edge-fade', separator: 'menu', switch: 'choice-card',
  tabs: 'icons', textarea: 'button', timeline: 'feed', toggle: 'group', tree: 'checkboxes',
}
const usable = (code) => !/\/primitive"|^import \{[^}]*\} from "@ui-sdk\/core\//m.test(code) // skip "build your own" snippets
// Examples that don't stand alone as a demo on the page.
const SKIP = new Set(['preferences/preferences'])
// Examples about wiring rather than looks (render props, controllers, state kept elsewhere) or
// that need the whole page (find-in-page, deep links): kept out of the demos.
const TECHNICAL = /^(render|custom-rendering|controller|controlled|presentation|find-in-page|deep-link|persistence|storage|outlet|overlay-host|keep-mounted|virtualized)$/
const local = (code) => !/from ["']\.\.?\//.test(code) // not ones needing sibling files
// Every example in a doc, with the section heading above it and the paragraph that explains it.
const examples = (md) => {
  const re = /^```(\S+) title="([^"]+)"[^\n]*\n([\s\S]*?)^```/gm
  const all = []
  for (let m; (m = re.exec(md)); ) {
    const before = md.slice(0, m.index)
    const h = [...before.matchAll(/^##+ (.+)$/gm)].pop()
    const prose = h ? before.slice(h.index + h[0].length).split(/\n\s*\n/).map((x) => x.trim()).find((x) => x && !x.startsWith('```') && !x.startsWith('<') && !x.startsWith('|')) : ''
    all.push({ title: m[2].replace(/\.\w+$/, ''), code: m[3], heading: h?.[1].trim() ?? '', text: (prose ?? '').replace(/\s*\n\s*/g, ' ').replace(/:$/, '.') })
  }
  return all
}
const firstExample = (all, name) => {
  const preferred = all.find((e) => e.title === PREFER[name] && usable(e.code) && local(e.code))
  return preferred ?? all.find((e) => usable(e.code)) ?? null
}

const adapt = {
  // React and Solid both use .tsx here; the pragma picks React's JSX runtime.
  react: (code) => `/** @jsxImportSource react */\n${code}`,
  // The gallery compiles Angular templates just in time, and JIT (unlike AOT) does not let
  // a recursive component use itself implicitly, so list it in its own imports.
  angular: (code) => {
    const out = code.replace(/@Component\(\{\s*selector: "\[(\w+)\]",\s*imports: \[([\s\S]*?)\][\s\S]*?\nclass (\w+)/g, (all, attr, list, cls) =>
      all.includes(` ${attr} `) || all.includes(`<div ${attr}`) ? all.replace(`imports: [${list}]`, `imports: [${list}  forwardRef(() => ${cls}),\n  ]`) : all)
      // JIT cannot see signal inputs either (AOT finds them at build time); declare them the way
      // Angular's own JIT transform does.
      .replace(/^(class \w+ \{\n)((?:.*\n)*?)(\})/gm, (all, head, body, end) => {
        const inputs = [...body.matchAll(/readonly (\w+) = input(\.required)?\b/g)]
        if (!inputs.length) return all
        const meta = inputs.map(([, n, req]) => `${n}: [{ type: Input, args: [{ isSignal: true, alias: "${n}", required: ${!!req} }] }]`).join(', ')
        return `${head}${body}  static propDecorators = { ${meta} }\n${end}`
      })
    return out === code ? code : out.replace(/^import \{ ([^}]*)\} from "@angular\/core"/m, (m, n) => `import { ${n.trim()}, forwardRef${out.includes('type: Input,') ? ', Input' : ''} } from "@angular/core"`)
  },
}

// Small edits to an example, the same in every framework. The colour picker's OKLCH area is the
// sRGB gamut, a sliver at most hues (the rest is a checkerboard); HSV fills its square.
const REWRITE = {
  // The avatar shows a picture of our own, not a stranger's profile photo off GitHub.
  avatar: (code) => code.replaceAll('https://github.com/shadcn.png', '/demo/avatar.svg').replace(/name: "shadcn"/, 'name: "Ada Lovelace"').replace(/alt="shadcn"/g, 'alt="Ada Lovelace"').replace(/>CN</, '>AL<').replace(/>shadcn</, '>Ada Lovelace<'),
  'color-picker': (code) => code
    .replace(/space="oklch"/, 'space="hsv" format="hex"')
    .replace(/(default-value|defaultValue)="oklch\(0\.62 0\.19 259\)"/, '$1="#3b82f6"')
    .replace(/aria-label="OKLCH"/, 'aria-label="Hex"'),
}

const names = []
// The other examples become the component's demos, where every framework has them.
const found = {} // name → title → frameworks that have it
const meta = {} // name → title → { heading, text } (from React's doc)
const main = {}
for (const fw of Object.keys(ext)) {
  const docs = join(pg, `node_modules/@ui-sdk/${fw}/docs/components`)
  const dir = join(out, fw)
  mkdirSync(dir, { recursive: true })
  for (const f of readdirSync(dir).filter((f) => f !== 'log.ts')) rmSync(join(dir, f), { recursive: true })
  for (const file of readdirSync(docs).filter((f) => f.endsWith('.md')).sort()) {
    const name = file.replace(/\.md$/, '')
    const all = examples(readFileSync(join(docs, file), 'utf8'))
    const first = firstExample(all, name)
    if (!first) { console.warn(`no example: ${fw}/${name}`); continue }
    const fix = (code) => adapt[fw]?.(REWRITE[name]?.(code) ?? code) ?? REWRITE[name]?.(code) ?? code
    writeFileSync(join(dir, `${name}.${ext[fw]}`), fix(first.code))
    if (fw === 'react') { names.push(name); main[name] = first.title }
    for (const e of all) {
      if (e === first || !usable(e.code) || !local(e.code) || e.title.includes('/')) continue
      ;((found[name] ??= {})[e.title] ??= new Set()).add(fw)
      if (fw === 'react') (meta[name] ??= {})[e.title] = { heading: e.heading, text: e.text }
      writeFileSync(join(dir, `${name}--${e.title}.${ext[fw]}`), fix(e.code))
    }
  }
}
const fws = Object.keys(ext)
const demos = {}
const human = (id) => id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
// At most two sentences of the doc's explanation.
const brief = (text) => (text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text]).slice(0, 2).join('').trim()
for (const [name, titles] of Object.entries(found)) {
  for (const [title, have] of Object.entries(titles)) {
    if (have.size === fws.length && meta[name]?.[title] && title !== main[name] && !SKIP.has(`${name}/${title}`) && !TECHNICAL.test(title)) (demos[name] ??= []).push({ id: title, heading: meta[name][title].heading, text: brief(meta[name][title].text) })
    else for (const fw of have) rmSync(join(out, fw, `${name}--${title}.${ext[fw]}`), { force: true })
  }
}
// A demo's name: its section's heading, or its own name where two share one (or it has none).
for (const list of Object.values(demos)) {
  const count = (h) => list.filter((o) => o.heading === h).length
  const shared = list.map((d) => count(d.heading) > 1)
  list.forEach((d, i) => {
    // Sentence case, as on the rest of the site (acronyms stay as they are).
    const heading = d.heading.split(' ').map((w, j) => (/^[A-Z0-9]{2,}$/.test(w) ? w : j ? w.toLowerCase() : w[0] + w.slice(1).toLowerCase())).join(' ')
    d.name = !d.heading || shared[i] ? (/^(demo|basic)$/.test(d.id) ? 'Basic' : human(d.id)) : heading
    delete d.heading
  })
}
writeFileSync(join(out, 'names.json'), JSON.stringify(names, null, 2) + '\n')
writeFileSync(join(out, 'demos.json'), JSON.stringify(demos, null, 1) + '\n')
console.log(`${names.length} components × ${fws.length} frameworks, ${Object.values(demos).flat().length} more demos`)
