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
const firstExample = (md, name) => {
  const re = /^```(\S+) title="([^"]+)"[^\n]*\n([\s\S]*?)^```/gm
  const all = []
  for (let m; (m = re.exec(md)); ) all.push({ title: m[2].replace(/\.\w+$/, ''), code: m[3] })
  const preferred = all.find((e) => e.title === PREFER[name] && usable(e.code) && !/from ["']\.\.?\//.test(e.code)) // not ones needing sibling files
  return (preferred ?? all.find((e) => usable(e.code)))?.code ?? null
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
for (const fw of Object.keys(ext)) {
  const docs = join(pg, `node_modules/@ui-sdk/${fw}/docs/components`)
  const dir = join(out, fw)
  mkdirSync(dir, { recursive: true })
  for (const f of readdirSync(dir).filter((f) => f !== 'log.ts')) rmSync(join(dir, f), { recursive: true })
  for (const file of readdirSync(docs).filter((f) => f.endsWith('.md')).sort()) {
    const name = file.replace(/\.md$/, '')
    const raw = firstExample(readFileSync(join(docs, file), 'utf8'), name)
    const code = raw && (REWRITE[name]?.(raw) ?? raw)
    if (!code) { console.warn(`no example: ${fw}/${name}`); continue }
    writeFileSync(join(dir, `${name}.${ext[fw]}`), adapt[fw]?.(code) ?? code)
    if (fw === 'react') names.push(name)
  }
}
writeFileSync(join(out, 'names.json'), JSON.stringify(names, null, 2) + '\n')
console.log(`${names.length} components × ${Object.keys(ext).length} frameworks`)
