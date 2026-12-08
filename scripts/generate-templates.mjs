// Full-page templates from registry/templates.mjs, in all six frameworks:
//   - a live demo that stacks each block's demo (apps/playground/src/animated/<fw>/<slug>.<ext>)
//   - the page people copy: one page file using the components with the demo props, plus a
//     content file with the sample copy it imports (registry/generated-templates/<fw>/…)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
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

/** The source of each `export const name = …` in items.ts, so a page can carry its own copy. */
function contentFor(names) {
  const lines = items.split('\n')
  const out = []
  for (const name of names) {
    const start = lines.findIndex((l) => new RegExp(`^export const ${name}\\b`).test(l))
    if (start < 0) throw new Error(`items.ts has no ${name}`)
    let end = start + 1
    while (end < lines.length && !/^(export |\/\/ |function |const |\/\*)/.test(lines[end]) && !(lines[end].trim() === '' && /^(export|\/\/)/.test(lines[end + 1] ?? ''))) end++
    out.push(lines.slice(start, end).join('\n').trimEnd())
  }
  return `// Sample copy for this page: replace it with your own.\n\n${out.join('\n\n')}\n`
}

// Expressions in demo props can use state variables: a page starts them at their initial value.
const substitute = (d, expr) => Object.entries(d.state ?? {}).reduce((e, [k, v]) => e.replace(new RegExp(`(?<![.\\w])${k}(?![\\w(])`, 'g'), `(${v})`), expr)

function page(fw, t, specs) {
  const used = [...new Set(specs.flatMap((s) => s.demo.imports ?? []))].sort()
  const props = (s) => Object.entries(s.demo.props ?? {}).map(([k, e]) => [k, substitute(s.demo, e)])
  const path = (s) => `./components/uiverse/${s.slug}`
  const content = used.length ? `import { ${used.join(', ')} } from './content'\n` : ''
  switch (fw) {
    case 'react':
    case 'solid': {
      const tags = specs.map((s) => `      <${s.name} ${props(s).map(([k, e]) => `${k}={${e}}`).join(' ')} />`.replace(/ +\/>/, ' />'))
      return `${specs.map((s) => `import { ${s.name} } from '${path(s)}'`).join('\n')}\n${content}\n// ${t.title}: ${t.description}\nexport function ${pascal(t.slug)}Page() {\n  return (\n    <main>\n${tags.join('\n')}\n    </main>\n  )\n}\n`
    }
    case 'vue': {
      const tags = specs.map((s) => `    <${s.name} ${props(s).map(([k, e]) => `:${kebab(k)}="${e.replace(/"/g, "'")}"`).join(' ')} />`.replace(/ +\/>/, ' />'))
      return `<script setup lang="ts">\n// ${t.title}: ${t.description}\n${specs.map((s) => `import ${s.name} from '${path(s)}.vue'`).join('\n')}\n${content}</script>\n\n<template>\n  <main>\n${tags.join('\n')}\n  </main>\n</template>\n`
    }
    case 'svelte': {
      const tags = specs.map((s) => `  <${s.name} ${props(s).map(([k, e]) => `${k}={${e}}`).join(' ')} />`.replace(/ +\/>/, ' />'))
      return `<script lang="ts">\n  // ${t.title}: ${t.description}\n${specs.map((s) => `  import ${s.name} from '${path(s)}.svelte'`).join('\n')}\n${content ? `  ${content}` : ''}</script>\n\n<main>\n${tags.join('\n')}\n</main>\n`
    }
    case 'angular': {
      const globals = ['Math', 'JSON', 'Date'].filter((g) => specs.some((s) => JSON.stringify(s.demo.props ?? {}).includes(`${g}.`)))
      const tags = specs.map((s) => `      <uv-${s.slug} ${props(s).map(([k, e]) => `[${k}]="${e.replace(/"/g, "'")}"`).join(' ')}></uv-${s.slug}>`.replace(/ +>/, '>'))
      return `import { Component } from '@angular/core'\n${specs.map((s) => `import { ${s.name} } from '${path(s)}'`).join('\n')}\n${content}\n// ${t.title}: ${t.description}\n@Component({\n  selector: 'app-${t.slug}',\n  imports: [${specs.map((s) => s.name).join(', ')}],\n  template: \`\n    <main>\n${tags.join('\n')}\n    </main>\n  \`,\n})\nexport class ${pascal(t.slug)}Page {\n${[...globals, ...used].map((n) => `  protected readonly ${n} = ${n}`).join('\n')}\n}\n`
    }
    case 'web': {
      const parts = specs.map((s, i) => `  define${s.name}()\n  const b${i} = document.createElement('uv-${s.slug}')\n${props(s).map(([k, e]) => `  Object.assign(b${i}, { ${k}: ${e} })`).join('\n')}`)
      return `${specs.map((s) => `import { define${s.name} } from '${path(s)}'`).join('\n')}\n${content}\n// ${t.title}: ${t.description}\nexport function mount${pascal(t.slug)}Page(root: HTMLElement) {\n  const main = document.createElement('main')\n${parts.join('\n')}\n  main.append(${specs.map((_, i) => `b${i}`).join(', ')})\n  root.append(main)\n}\n`
    }
  }
}

function demo(fw, t, specs) {
  const names = specs.map((s, i) => [`B${i}`, s.slug])
  switch (fw) {
    case 'react':
      return `/** @jsxImportSource react */\n// ${MARK}: edit it, then run \`pnpm generate\`.\n${names.map(([n, s]) => `import { Example as ${n} } from './${s}'`).join('\n')}\n\nexport function Example() {\n  return (\n    <div data-slot="template-page">\n${names.map(([n]) => `      <${n} />`).join('\n')}\n    </div>\n  )\n}\n`
    case 'solid':
      return `// ${MARK}: edit it, then run \`pnpm generate\`.\n${names.map(([n, s]) => `import { Example as ${n} } from './${s}'`).join('\n')}\n\nexport function Example() {\n  return (\n    <div data-slot="template-page">\n${names.map(([n]) => `      <${n} />`).join('\n')}\n    </div>\n  )\n}\n`
    case 'vue':
      return `<script setup lang="ts">\n// ${MARK}: edit it, then run \`pnpm generate\`.\n${names.map(([n, s]) => `import ${n} from './${s}.vue'`).join('\n')}\n</script>\n\n<template>\n  <div data-slot="template-page">\n${names.map(([n]) => `    <${n} />`).join('\n')}\n  </div>\n</template>\n`
    case 'svelte':
      return `<script lang="ts">\n  // ${MARK}: edit it, then run \`pnpm generate\`.\n${names.map(([n, s]) => `  import ${n} from './${s}.svelte'`).join('\n')}\n</script>\n\n<div data-slot="template-page">\n${names.map(([n]) => `  <${n} />`).join('\n')}\n</div>\n`
    case 'angular':
      return `// ${MARK}: edit it, then run \`pnpm generate\`.\nimport { Component } from '@angular/core'\n${names.map(([n, s]) => `import { Example as ${n} } from './${s}'`).join('\n')}\n\n@Component({\n  selector: 'demo-${t.slug}',\n  imports: [${names.map(([n]) => n).join(', ')}],\n  template: \`\n    <div data-slot="template-page">\n${names.map(([, s]) => `      <demo-${s}></demo-${s}>`).join('\n')}\n    </div>\n  \`,\n})\nexport class Example {}\n`
    case 'web':
      return `// ${MARK}: edit it, then run \`pnpm generate\`.\n${names.map(([n, s]) => `import { mount as ${n} } from './${s}'`).join('\n')}\n\nexport function mount(root: HTMLElement) {\n  const page = document.createElement('div')\n  page.dataset.slot = 'template-page'\n  root.append(page)\n  for (const m of [${names.map(([n]) => n).join(', ')}]) {\n    const part = document.createElement('div')\n    page.append(part)\n    m(part)\n  }\n}\n`
  }
}

const index = []
for (const t of templates) {
  const specs = []
  for (const slug of t.blocks) specs.push((await import(pathToFileURL(join(root, 'registry', slug, `${slug}.spec.mjs`)).href)).default)
  const used = [...new Set(specs.flatMap((s) => s.demo.imports ?? []))].sort()
  for (const fw of Object.keys(EXT)) {
    writeFileSync(join(demos, fw, `${t.slug}.${EXT[fw]}`), demo(fw, t, specs))
    mkdirSync(join(outCode, fw), { recursive: true })
    writeFileSync(join(outCode, fw, `${t.slug}.${EXT[fw]}`), page(fw, t, specs))
  }
  mkdirSync(join(outCode, 'content'), { recursive: true })
  writeFileSync(join(outCode, 'content', `${t.slug}.ts`), contentFor(used))
  index.push(t.slug)
}
const file = join(demos, 'index.json')
const json = JSON.parse(readFileSync(file, 'utf8'))
json.templates = index
writeFileSync(file, JSON.stringify(json, null, 2) + '\n')
console.log(`templates: ${index.length}`)
