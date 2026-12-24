// Copies the first example of every UI SDK component doc, in each of the six
// frameworks, into apps/playground/src/components/<framework>/<component>.<ext>.
// UI SDK (MIT, vercel-labs/ui) ships the same example per framework; the gallery
// renders all of them under @uispace/theme so one stylesheet is checked everywhere.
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
  avatar: (code) => code.replaceAll('https://github.com/shadcn.png', '/demo/ada.jpg').replace(/name: "shadcn"/, 'name: "Ada Lovelace"').replace(/alt="shadcn"/g, 'alt="Ada Lovelace"').replace(/>CN</, '>AL<').replace(/>shadcn</, '>Ada Lovelace<'),
  // A real photo to crop, a clear main action, and a few toppings that look like themselves.
  'image-cropper': (code) => code.replace(/`data:image\/svg\+xml,\$\{encodeURIComponent\([\s\S]*?\)\}`/, '"/demo/fuji.jpg"').replaceAll('Mountains at sunset', 'Mount Fuji at sunset'),
  // The save is the filled button; the text toolbar opens with bold already on.
  button: (code) => code.replace(/(<Button|<button uiButton)(?=[\s>])/, '$1 data-variant="solid"').replace('<button>Save', '<button data-variant="solid">Save').replace('<ui-button><a ', '<ui-button><a data-variant="solid" ').replace('<a uiButton href="#installation"', '<a uiButton data-variant="solid" href="#installation"'),
  toggle: (code) => code.replace(/(<ToggleGroup|<div uiToggleGroup|<ui-toggle-group) multiple aria-label="Text formatting"/, (m, tag) => `${m} ${tag.startsWith('<div') ? `[defaultValue]="['bold']"` : tag.startsWith('<ui') ? 'default-value="bold"' : code.includes('<template>') ? `:default-value="['bold']"` : 'defaultValue={["bold"]}'}`),
  // A delete is red, a save is filled, and plans and parcels are easy to tell apart.
  'alert-dialog': (code) => code.replace(/data-variant="solid"(\s+)value="confirm"/, 'data-variant="destructive"$1value="confirm"').replace(/(<ui-alert-dialog-close value="confirm">\s*<button)(?: data-variant="solid")?/, '$1 data-variant="destructive"'),
  radio: (code) => !code.includes('"Hobby"') ? code : code.replace(/label: "Hobby"/, 'label: "🌱 Hobby"').replace(/label: "Pro"/, 'label: "⚡ Pro"').replace(/label: "Enterprise"/, 'label: "🏢 Enterprise"'),
  collapsible: (code) => code.replace(/"Linen shirt"/, '"👕 Linen shirt"').replace(/"Canvas tote"/, '"👜 Canvas tote"').replace(/"Wool socks"/, '"🧦 Wool socks"'),
  checkbox: (code) => code.replace(/label: "Cheese"/, 'label: "🧀 Cheese"').replace(/label: "Mushrooms"/, 'label: "🍄 Mushrooms"').replace(/label: "Olives"/, 'label: "🫒 Olives"').replace(/label: "Peppers"/, 'label: "🌶️ Peppers"'),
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
  for (const f of readdirSync(dir).filter((f) => f !== 'log.ts' && !f.startsWith('form-kitchen-sink.'))) rmSync(join(dir, f), { recursive: true })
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

// uispace's own demos for a primitive: what the theme adds (variants, sizes), written once as a
// small tree and printed in each framework's syntax. They come first on the component's page.
// A node is a button (btn), an element ({ tag, cls, kids }) or text. Layout classes live in
// apps/playground/src/components/demos.css (.bd-*), on the theme's tokens.
const ICONS = {
  download: ['M12 15V3', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5'],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
  plus: ['M5 12h14', 'M12 5v14'],
  bold: ['M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8'],
  italic: ['M19 4h-9', 'M14 20H5', 'M15 4 9 20'],
  link: ['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
  copy: ['M8 8h12v12H8z', 'M4 16V4h12'],
  share: ['M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7', 'm16 6-4-4-4 4', 'M12 2v13'],
}
const btn = (label, attrs = {}, { icon, after, only } = {}) => ({ b: true, label, attrs, icon, after, only })
const div = (cls, kids, tag = 'div') => ({ tag, cls, kids })
const cell = (b, caption) => div('bd-cell', [b, div('bd-caption', [caption], 'code')])
const THEME = {
  button: [
    { id: 'variants', name: 'Variants', text: 'Set `data-variant` to `solid`, `secondary`, `soft`, `outline`, `ghost`, `link`, `destructive` or `destructive-soft`. Leave it off for the raised default.',
      items: [div('bd-grid', [
        cell(btn('Default'), 'default'), cell(btn('Solid', { 'data-variant': 'solid' }), 'solid'), cell(btn('Secondary', { 'data-variant': 'secondary' }), 'secondary'),
        cell(btn('Soft', { 'data-variant': 'soft' }), 'soft'), cell(btn('Outline', { 'data-variant': 'outline' }), 'outline'), cell(btn('Ghost', { 'data-variant': 'ghost' }), 'ghost'),
        cell(btn('Link', { 'data-variant': 'link' }), 'link'), cell(btn('Delete', { 'data-variant': 'destructive' }), 'destructive'), cell(btn('Remove', { 'data-variant': 'destructive-soft' }), 'destructive-soft'),
      ])] },
    { id: 'sizes', name: 'Sizes', text: '`data-size` takes `sm` or `lg`, or `icon-sm`, `icon` and `icon-lg` for a square button that holds only an icon. Icons and gaps grow with the size.',
      items: [div('bd-rows', [
        div('bd-row', [cell(btn('Small', { 'data-size': 'sm' }, { icon: 'plus' }), 'sm'), cell(btn('Default', {}, { icon: 'plus' }), 'default'), cell(btn('Large', { 'data-size': 'lg' }, { icon: 'plus' }), 'lg')]),
        div('bd-row', [cell(btn('Add', { 'data-size': 'icon-sm' }, { icon: 'plus', only: true }), 'icon-sm'), cell(btn('Add', { 'data-size': 'icon' }, { icon: 'plus', only: true }), 'icon'), cell(btn('Add', { 'data-size': 'icon-lg' }, { icon: 'plus', only: true }), 'icon-lg')]),
      ])] },
    { id: 'with-icon', name: 'With an icon', text: 'Put an `svg` before or after the label. The theme sizes it to the button and balances the space on both sides.',
      items: [div('bd-row', [btn('Download', { 'data-variant': 'solid' }, { icon: 'download' }), btn('Continue', {}, { icon: 'arrow', after: true }), btn('Delete', { 'data-variant': 'destructive' }, { icon: 'trash' }), btn('Export', { 'data-variant': 'soft' }, { icon: 'download' })])] },
    { id: 'in-use', name: 'In use', text: 'One filled button for the main action, quieter ones around it: a confirmation, a toolbar of icon buttons, and an invite row.',
      items: [div('bd-scenes', [
        div('bd-panel', [
          div('bd-title', ['Delete this project?'], 'b'),
          div('bd-text', ['Its 12 pages and their history go for good.'], 'p'),
          div('bd-actions', [btn('Cancel', { 'data-variant': 'ghost' }), btn('Delete project', { 'data-variant': 'destructive' }, { icon: 'trash' })]),
        ]),
        div('bd-panel', [
          div('bd-toolbar', [
            btn('Bold', { 'data-variant': 'ghost', 'data-size': 'icon-sm' }, { icon: 'bold', only: true }),
            btn('Italic', { 'data-variant': 'ghost', 'data-size': 'icon-sm' }, { icon: 'italic', only: true }),
            btn('Link', { 'data-variant': 'ghost', 'data-size': 'icon-sm' }, { icon: 'link', only: true }),
            div('bd-spacer', []),
            btn('Publish', { 'data-variant': 'solid', 'data-size': 'sm' }),
          ]),
          div('bd-actions', [btn('Copy link', { 'data-variant': 'secondary' }, { icon: 'copy' }), btn('Invite', { 'data-variant': 'solid' }, { icon: 'share' })]),
        ]),
      ])] },
  ],
}
const svgOf = (name, jsx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${jsx ? 'strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"' : 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${ICONS[name].map((d) => `<path d="${d}" />`).join('')}</svg>`
const inner = (b, jsx) => {
  const svg = b.icon ? svgOf(b.icon, jsx) : ''
  if (b.only) return `${svg}<span data-slot="sr-only">${b.label}</span>`
  return b.after ? `${b.label}${svg}` : `${svg}${b.label}`
}
const attrs = (a) => Object.entries(a).map(([k, v]) => ` ${k}="${v}"`).join('')
const buttonOf = {
  react: (b) => `<Button${attrs(b.attrs)}>${inner(b, true)}</Button>`,
  solid: (b) => `<Button${attrs(b.attrs)}>${inner(b, false)}</Button>`,
  vue: (b) => `<Button${attrs(b.attrs)}>${inner(b, false)}</Button>`,
  svelte: (b) => `<Button${attrs(b.attrs)}>${inner(b, false)}</Button>`,
  angular: (b) => `<button uiButton type="button"${attrs(b.attrs)}>${inner(b, false)}</button>`,
  web: (b) => `<ui-button><button type="button"${attrs(b.attrs)}>${inner(b, false)}</button></ui-button>`,
}
const print = (fw, n, ind = '') => {
  if (typeof n === 'string') return ind + n
  if (n.b) return ind + buttonOf[fw](n)
  const cls = fw === 'react' ? 'className' : 'class'
  const inline = n.kids.every((k) => typeof k === 'string')
  return inline
    ? `${ind}<${n.tag} ${cls}="${n.cls}">${n.kids.join('')}</${n.tag}>`
    : `${ind}<${n.tag} ${cls}="${n.cls}">\n${n.kids.map((k) => print(fw, k, ind + '  ')).join('\n')}\n${ind}</${n.tag}>`
}
const file = {
  react: (body) => `/** @jsxImportSource react */\nimport { Button } from "@ui-sdk/react/button"\n\nfunction Example() {\n  return (\n${body('    ')}\n  )\n}\n\nexport { Example }\n`,
  solid: (body) => `import { Button } from "@ui-sdk/solid/button"\n\nfunction Example() {\n  return (\n${body('    ')}\n  )\n}\n\nexport { Example }\n`,
  vue: (body) => `<script setup lang="ts">\nimport { Button } from "@ui-sdk/vue/button"\n</script>\n\n<template>\n${body('  ')}\n</template>\n`,
  svelte: (body) => `<script lang="ts">\n  import { Button } from "@ui-sdk/svelte/button"\n</script>\n\n${body('')}\n`,
  angular: (body) => `import { Component } from "@angular/core"\nimport { Button } from "@ui-sdk/angular/button"\n\n@Component({\n  imports: [Button],\n  template: \`\n${body('    ')}\n  \`,\n})\nclass Example {}\n\nexport { Example }\n`,
  web: (body) => `import "@ui-sdk/web/button"\n\nfunction mount(root: HTMLElement) {\n  root.innerHTML = \`\n${body('    ')}\n  \`\n}\n\nexport { mount }\n`,
}
for (const [name, list] of Object.entries(THEME)) {
  for (const d of list) for (const fw of fws) writeFileSync(join(out, fw, `${name}--${d.id}.${ext[fw]}`), file[fw]((ind) => d.items.map((n) => print(fw, n, ind)).join('\n')))
  demos[name] = [...list.map(({ id, name: n, text }) => ({ id, text, name: n })), ...(demos[name] ?? [])]
}
writeFileSync(join(out, 'names.json'), JSON.stringify(names, null, 2) + '\n')
writeFileSync(join(out, 'demos.json'), JSON.stringify(demos, null, 1) + '\n')
console.log(`${names.length} components × ${fws.length} frameworks, ${Object.values(demos).flat().length} more demos`)
