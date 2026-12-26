// Full-page templates from registry/templates.mjs, in all six frameworks:
//   - the page people copy: one page file using the components with the template's props, and
//     a content file beside it with the page's data and its look (registry/generated-templates/…)
//   - a live demo that is the same page, wired to the playground (apps/playground/src/animated/<fw>/<slug>.<ext>)
// A template's brand becomes CSS variables and a colour scheme on its <main>, so the page keeps
// its look wherever it is pasted. A section may sit on a Pro scene (`{ backdrop: 'galaxy' }`):
// the scene fills the section behind the block, which goes see-through over it.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const demos = join(root, 'apps/playground/src/animated')
const outCode = join(root, 'registry/generated-templates')
const MARK = 'Generated from registry/templates.mjs'
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
const pascal = (s) => s.split('-').map(cap).join('')
const EXT = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

const templates = (await import(pathToFileURL(join(root, 'registry/templates.mjs')).href)).default
const items = readFileSync(join(demos, 'items.ts'), 'utf8')

// ---------------------------------------------------------------- the look

const FONTS = {
  sans: null,
  system: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: '"Newsreader", "Iowan Old Style", "Palatino Linotype", Charter, Georgia, serif',
  rounded: 'ui-rounded, "SF Pro Rounded", "Nunito", ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace',
}

/** CSS variables for a brand: its accent in both schemes, radius and font. */
function themeOf(b) {
  const h = b.hue ?? 277
  const k = b.chroma ?? 1
  const c = (n) => (n * k).toFixed(3)
  const vars = {
    '--ui-primary': `light-dark(oklch(0.52 ${c(0.17)} ${h}), oklch(0.8 ${c(0.17)} ${h}))`,
    '--ui-primary-foreground': `light-dark(oklch(0.99 0.01 ${h}), oklch(0.2 0.05 ${h}))`,
    '--ui-ring': `light-dark(oklch(0.52 ${c(0.17)} ${h} / 0.24), oklch(0.8 ${c(0.17)} ${h} / 0.3))`,
    '--ui-ring-border': `light-dark(oklch(0.52 ${c(0.17)} ${h} / 0.7), oklch(0.8 ${c(0.17)} ${h} / 0.8))`,
    '--us-chart-1': 'var(--ui-primary)',
    '--us-focus': 'var(--ui-primary)',
  }
  if (b.radius !== undefined) vars['--ui-radius'] = `${b.radius}px`
  if (FONTS[b.font]) vars['--ui-font-sans'] = FONTS[b.font]
  return vars
}

// ---------------------------------------------------------------- content

const exportsOf = (src) => [...src.matchAll(/^export const (\w+)/gm)].map((m) => m[1])

/** The source of each `export const name = …` in items.ts (for props a template leaves at the demo's). */
function fromItems(names) {
  const lines = items.split('\n')
  const out = []
  for (const name of names) {
    const start = lines.findIndex((l) => new RegExp(`^export const ${name}\\b`).test(l))
    if (start < 0) throw new Error(`items.ts has no ${name}`)
    let end = start + 1
    while (end < lines.length && !/^(export |\/\/ |function |const |\/\*)/.test(lines[end]) && !(lines[end].trim() === '' && /^(export|\/\/)/.test(lines[end + 1] ?? ''))) end++
    // Type annotations would need imports the content file doesn't have.
    out.push(lines.slice(start, end).join('\n').trimEnd().replace(new RegExp(`^export const ${name}: [^=]+=`), `export const ${name} =`))
  }
  return out.join('\n\n')
}

function contentFile(t, own, extra) {
  const theme = themeOf(t.brand ?? {})
  const style = Object.entries(theme).map(([k, v]) => `${k}: ${v}`).join('; ')
  return [
    own.trimEnd(),
    extra ? `\n// Shared sample data.\n${extra}` : '',
    `\n// The page's look: the brand's accent, radius and type, set on <main>.\nexport const theme: Record<string, string> = ${JSON.stringify(theme, null, 2)}\nexport const themeStyle = ${JSON.stringify(style)}\n`,
  ].join('\n')
}

// ---------------------------------------------------------------- page code

// Expressions in demo props can use state variables: a page starts them at their initial value.
const substitute = (d, expr) => Object.entries(d.state ?? {}).reduce((e, [k, v]) => e.replace(new RegExp(`(?<![.\\w])${k}(?![\\w(])`, 'g'), `(${v})`), expr)

/** The props for one section: the template's own, plus the demo's for a required prop it leaves out.
    An optional prop is never filled in from the demo: its words are another brand's. */
function propsOf(spec, overrides) {
  const optional = new Set(spec.props.filter((p) => p.optional).map((p) => p.name))
  const merged = { ...Object.fromEntries(Object.entries(spec.demo.props ?? {}).filter(([k]) => !optional.has(k))), ...overrides }
  return Object.entries(merged).filter(([, e]) => e !== null && e !== undefined).map(([k, e]) => [k, substitute(spec.demo, e)])
}

const identifiers = (expr) => [...expr.replace(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/g, '').matchAll(/(?<![.\w'"])([A-Za-z_$][\w$]*)(?![\w'"])/g)].map((m) => m[1])

function code(fw, t, sections, names, mode) {
  const demo = mode === 'demo'
  const b = t.brand ?? {}
  const pathOf = (s) => (s.pro ? (demo ? `@registry-pro/${fw}/${s.slug}` : `./components/uispace-pro/${s.slug}`) : demo ? `@registry/${fw}/${s.slug}` : `./components/uispace/${s.slug}`)
  // Every component the page uses once: blocks, then the Pro scenes behind them.
  const used_ = [...sections.map(({ spec }) => spec), ...sections.filter((x) => x.backdrop).map((x) => x.backdrop.spec)].filter((s, i, l) => l.findIndex((o) => o.slug === s.slug) === i)
  const contentPath = demo ? `../template-content/${t.slug}` : './content'
  const attrs = (styleAttr) => [`data-template="${t.slug}"`, 'data-us=""', b.scheme ? `data-us-scheme="${b.scheme}"` : '', b.look ? `data-template-look="${b.look}"` : '', b.layout === 'app' ? 'data-template-layout="app"' : '', styleAttr].filter(Boolean).join(' ')
  const app = b.layout === 'app'
  // Each section in a wrapper; in an app layout the first one is the sidebar.
  const wrap = (tags, indent) => {
    const sec = (tag) => {
      const t = typeof tag === 'string' ? { tag } : tag
      return t.bd ? `${indent}<div data-slot="template-section" data-backdrop="${t.bd.slug}">\n${indent}  ${t.bdTag.trim()}\n${indent}  ${t.tag.trim()}\n${indent}</div>` : `${indent}<div data-slot="template-section">${t.tag.trim()}</div>`
    }
    if (!app) return tags.map(sec).join('\n')
    return `${indent}<aside data-slot="template-aside">${(tags[0].tag ?? tags[0]).trim()}</aside>\n${indent}<div data-slot="template-main">\n${tags.slice(1).map((x) => sec(x).replace(indent, `${indent}  `)).join('\n')}\n${indent}</div>`
  }
  const used = names.length ? names.join(', ') : ''
  const head = demo ? `// ${MARK}: edit it, then run \`pnpm generate\`.\n` : ''
  const about = `// ${t.title}: ${t.description}`
  switch (fw) {
    case 'react':
    case 'solid': {
      const one = (spec, props) => `<${spec.name} ${props.map(([k, e]) => `${k}={${e}}`).join(' ')} />`.replace(/ +\/>/, ' />')
      const tags = sections.map(({ spec, props, backdrop }) => ({ tag: one(spec, props), bd: backdrop?.spec, bdTag: backdrop && one(backdrop.spec, backdrop.props) }))
      const typeImport = fw === 'react' ? "import type { CSSProperties } from 'react'\n" : ''
      const style = fw === 'react' ? 'style={theme as CSSProperties}' : 'style={theme}'
      const inner = wrap(tags, demo ? '        ' : '      ')
      const body = demo
        ? `    <div data-slot="template-page">\n      <main ${attrs(style)}>\n${inner}\n      </main>\n    </div>`
        : `    <main ${attrs(style)}>\n${inner}\n    </main>`
      return `${fw === 'react' && demo ? '/** @jsxImportSource react */\n' : ''}${head}${typeImport}${used_.map((spec) => `import { ${spec.name} } from '${pathOf(spec)}'`).join('\n')}\nimport { ${[used, 'theme'].filter(Boolean).join(', ')} } from '${contentPath}'\n\n${about}\nexport function ${demo ? 'Example' : `${pascal(t.slug)}Page`}() {\n  return (\n${body}\n  )\n}\n`
    }
    case 'vue': {
      const one = (spec, props) => `<${spec.name} ${props.map(([k, e]) => `:${kebab(k)}="${e.replace(/"/g, "'")}"`).join(' ')} />`.replace(/ +\/>/, ' />')
      const tags = sections.map(({ spec, props, backdrop }) => ({ tag: one(spec, props), bd: backdrop?.spec, bdTag: backdrop && one(backdrop.spec, backdrop.props) }))
      const main = `<main ${attrs(':style="theme"')}>\n${wrap(tags, demo ? '      ' : '    ')}\n${demo ? '    ' : '  '}</main>`
      return `<script setup lang="ts">\n${head}${about}\n${used_.map((spec) => `import ${spec.name} from '${pathOf(spec)}.vue'`).join('\n')}\nimport { ${[used, 'theme'].filter(Boolean).join(', ')} } from '${contentPath}'\n</script>\n\n<template>\n${demo ? '  <div data-slot="template-page">\n    ' : '  '}${main}${demo ? '\n  </div>' : ''}\n</template>\n`
    }
    case 'svelte': {
      const one = (spec, props) => `<${spec.name} ${props.map(([k, e]) => `${k}={${e}}`).join(' ')} />`.replace(/ +\/>/, ' />')
      const tags = sections.map(({ spec, props, backdrop }) => ({ tag: one(spec, props), bd: backdrop?.spec, bdTag: backdrop && one(backdrop.spec, backdrop.props) }))
      const main = `<main ${attrs('style={themeStyle}')}>\n${wrap(tags, demo ? '    ' : '  ')}\n${demo ? '  ' : ''}</main>`
      return `<script lang="ts">\n  ${head ? `${head.trim()}\n  ` : ''}${about}\n${used_.map((spec) => `  import ${spec.name} from '${pathOf(spec)}.svelte'`).join('\n')}\n  import { ${[used, 'themeStyle'].filter(Boolean).join(', ')} } from '${contentPath}'\n</script>\n\n${demo ? '<div data-slot="template-page">\n  ' : ''}${main}${demo ? '\n</div>' : ''}\n`
    }
    case 'angular': {
      const globals = ['Math', 'JSON', 'Date'].filter((g) => sections.some(({ props }) => props.some(([, e]) => e.includes(`${g}.`))))
      const one = (spec, props) => `<us-${spec.slug} ${props.map(([k, e]) => `[${k}]="${e.replace(/"/g, "'")}"`).join(' ')}></us-${spec.slug}>`.replace(/ +>/, '>')
      const tags = sections.map(({ spec, props, backdrop }) => ({ tag: one(spec, props), bd: backdrop?.spec, bdTag: backdrop && one(backdrop.spec, backdrop.props) }))
      const main = `<main ${attrs('[attr.style]="themeStyle"')}>\n${wrap(tags, demo ? '        ' : '      ')}\n${demo ? '      ' : '    '}</main>`
      const fields = [...globals, ...names, 'themeStyle'].map((n) => `  protected readonly ${n} = ${n}`).join('\n')
      return `${head}import { Component } from '@angular/core'\n${used_.map((spec) => `import { ${spec.name} } from '${pathOf(spec)}'`).join('\n')}\nimport { ${[used, 'themeStyle'].filter(Boolean).join(', ')} } from '${contentPath}'\n\n${about}\n@Component({\n  selector: '${demo ? `demo-${t.slug}` : `app-${t.slug}`}',\n  imports: [${used_.map((spec) => spec.name).join(', ')}],\n  template: \`\n    ${demo ? '<div data-slot="template-page">\n      ' : ''}${main}${demo ? '\n    </div>' : ''}\n  \`,\n})\nexport class ${demo ? 'Example' : `${pascal(t.slug)}Page`} {\n${fields}\n}\n`
    }
    case 'web': {
      const one = (spec, props, v) => `  const ${v} = document.createElement('us-${spec.slug}')\n${props.map(([k, e]) => `  Object.assign(${v}, { ${k}: ${e} })`).join('\n')}`
      const make = [`  ${used_.map((spec) => `define${spec.name}()`).join('\n  ')}`, ...sections.map(({ spec, props, backdrop }, i) => [one(spec, props, `b${i}`), backdrop ? one(backdrop.spec, backdrop.props, `s${i}`) : ''].filter(Boolean).join('\n'))]
      const section = (i) => (sections[i].backdrop ? `section(b${i}, s${i}, '${sections[i].backdrop.spec.slug}')` : `section(b${i})`)
      const place = app
        ? `  const aside = document.createElement('aside')\n  aside.dataset.slot = 'template-aside'\n  aside.append(b0)\n  const body = document.createElement('div')\n  body.dataset.slot = 'template-main'\n  body.append(${sections.slice(1).map((_, i) => section(i + 1)).join(', ')})\n  main.append(aside, body)`
        : `  main.append(${sections.map((_, i) => section(i)).join(', ')})`
      const setAttrs = [`  main.dataset.template = '${t.slug}'`, b.scheme ? `  main.dataset.usScheme = '${b.scheme}'` : '', b.look ? `  main.dataset.templateLook = '${b.look}'` : '', app ? "  main.dataset.templateLayout = 'app'" : '', "  main.setAttribute('style', themeStyle)"].filter(Boolean).join('\n')
      return `${head}${used_.map((spec) => `import { define${spec.name} } from '${pathOf(spec)}'`).join('\n')}\nimport { ${[used, 'themeStyle'].filter(Boolean).join(', ')} } from '${contentPath}'\n\n${about}\nconst section = (el: HTMLElement, scene?: HTMLElement, name?: string) => {\n  const wrap = document.createElement('div')\n  wrap.dataset.slot = 'template-section'\n  if (scene && name) {\n    wrap.dataset.backdrop = name\n    wrap.append(scene)\n  }\n  wrap.append(el)\n  return wrap\n}\n\nexport function ${demo ? 'mount' : `mount${pascal(t.slug)}Page`}(root: HTMLElement) {\n  const main = document.createElement('main')\n${setAttrs}\n${make.join('\n')}\n${place}\n  ${demo ? "const page = document.createElement('div')\n  page.dataset.slot = 'template-page'\n  page.append(main)\n  root.append(page)" : 'root.append(main)'}\n}\n`
    }
  }
}

// ---------------------------------------------------------------- write

const index = []
for (const t of templates) {
  const own = readFileSync(join(root, 'registry/template-content', `${t.slug}.ts`), 'utf8')
  const ownNames = new Set(exportsOf(own))
  const itemNames = new Set(exportsOf(items))
  const sections = []
  for (const [slug, overrides = {}, opts = {}] of t.sections) {
    const spec = (await import(pathToFileURL(join(root, 'registry', slug, `${slug}.spec.mjs`)).href)).default
    let backdrop
    if (opts.backdrop) {
      // A scene is open (registry/<slug>, @uispace/scenes) or Pro (registry/pro/<slug>).
      const open = existsSync(join(root, 'registry', opts.backdrop, `${opts.backdrop}.spec.mjs`))
      const bd = { ...(await import(pathToFileURL(join(root, open ? 'registry' : 'registry/pro', opts.backdrop, `${opts.backdrop}.spec.mjs`)).href)).default, pro: !open }
      backdrop = { spec: bd, props: Object.entries(opts.scene ?? {}) }
    }
    sections.push({ spec, props: propsOf(spec, overrides), backdrop })
  }
  const refs = [...new Set(sections.flatMap(({ props, backdrop }) => [...props, ...(backdrop?.props ?? [])].flatMap(([, e]) => identifiers(e))))]
  const fromContent = refs.filter((n) => ownNames.has(n))
  const fromShared = refs.filter((n) => !ownNames.has(n) && itemNames.has(n))
  if (fromShared.length) console.warn(`  ${t.slug}: uses shared sample data (${fromShared.join(', ')}); give it its own in registry/template-content/${t.slug}.ts`)
  const names = [...fromContent, ...fromShared].sort()
  const content = contentFile(t, own, fromShared.length ? fromItems(fromShared) : '')
  mkdirSync(join(outCode, 'content'), { recursive: true })
  writeFileSync(join(outCode, 'content', `${t.slug}.ts`), content)
  mkdirSync(join(demos, 'template-content'), { recursive: true })
  writeFileSync(join(demos, 'template-content', `${t.slug}.ts`), `// ${MARK} and registry/template-content: edit those, then run \`pnpm generate\`.\n${content}`)
  for (const fw of Object.keys(EXT)) {
    mkdirSync(join(outCode, fw), { recursive: true })
    writeFileSync(join(outCode, fw, `${t.slug}.${EXT[fw]}`), code(fw, t, sections, names, 'page'))
    writeFileSync(join(demos, fw, `${t.slug}.${EXT[fw]}`), code(fw, t, sections, names, 'demo'))
  }
  index.push(t.slug)
}
const file = join(demos, 'index.json')
const json = JSON.parse(readFileSync(file, 'utf8'))
json.templates = index
writeFileSync(file, JSON.stringify(json, null, 2) + '\n')
console.log(`templates: ${index.length}`)
