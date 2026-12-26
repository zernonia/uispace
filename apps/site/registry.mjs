// The machine-readable registry, written into the site at build time:
//   /r/index.json                  every component, block and template
//   /r/<framework>/<slug>.json     one item: dependencies, the files to add, usage, docs
//   /r/<slug>.json, /r/shadcn-vue/<slug>.json, /r/shadcn-svelte/<slug>.json
//                                  shadcn registries for React, Vue and Svelte (shadcn.mjs)
// The MCP server (worker.ts) and "Copy for AI" read the same files.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildShadcn, aliasBlocks, usesOf, SHADCN } from './shadcn.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const EXT = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '')
// Components that also come as parts (a Root and its parts): their files, per framework.
const PARTS = existsSync(join(root, 'registry/generated/parts.json')) ? JSON.parse(readFileSync(join(root, 'registry/generated/parts.json'), 'utf8')) : {}
const partFiles = (slug, fw) => (PARTS[slug]?.[fw] ?? []).map((name) => ({ name, content: read(join(root, 'registry/generated', fw, name)) }))
const PAGE = { react: 'Page.tsx', vue: 'Page.vue', svelte: 'Page.svelte', solid: 'Page.tsx', angular: 'page.component.ts', web: 'page.ts' }

export function buildRegistry(catalog, docs, out, site) {
  const dir = join(out, 'r')
  for (const f of FWS) mkdirSync(join(dir, f), { recursive: true })
  const index = catalog.map((c) => ({
    slug: c.slug,
    title: c.title,
    description: c.description,
    kind: c.kind,
    ...(c.category ? { category: c.category } : {}),
    ...(c.blocks ? { blocks: c.blocks } : {}),
    pro: c.pro,
    docs: `${site}/c/${c.slug}/`,
    markdown: `${site}/c/${c.slug}/index.md`,
  }))
  writeFileSync(join(dir, 'index.json'), JSON.stringify({ name: 'uispace', homepage: site, frameworks: FWS, items: index }, null, 2))

  const slugs = new Set(catalog.map((c) => c.slug))
  for (const c of catalog) {
    const d = docs[c.slug]
    if (!d) continue
    for (const f of FWS) {
      let files = []
      let note = ''
      if (c.kind === 'template') {
        // Where the CLIs put a template (components/uispace/templates/<slug>/), its blocks two
        // folders up, so two templates never overwrite each other's page.
        files = [
          { path: `components/uispace/templates/${c.slug}/${PAGE[f]}`, content: aliasBlocks(read(join(root, 'registry/generated-templates', f, `${c.slug}.${EXT[f]}`))) },
          { path: `components/uispace/templates/${c.slug}/content.ts`, content: read(join(root, 'registry/generated-templates/content', `${c.slug}.ts`)) },
        ]
        note = `Also add these blocks to components/uispace/: ${c.blocks.join(', ')} (each is its own registry item).`
      } else if (c.kind === 'primitive') {
        note = 'A UI SDK primitive: install the packages and use the parts as in usage; @uispace/theme styles them (with @uispace/theme/scoped, put data-us on an element around them, and on their popups).'
      } else if (c.pro) {
        note = 'A uispace Pro component: the source comes with a licence (see /pricing/). Usage is shown here.'
      } else {
        const content = read(join(root, 'registry/generated', f, `${c.slug}.${EXT[f]}`))
        if (content) files = [{ path: `components/uispace/${c.slug}.${EXT[f]}`, content }, ...partFiles(c.slug, f).map((x) => ({ path: `components/uispace/${x.name}`, content: x.content }))]
      }
      // The other uispace components its files import, which have to be added too.
      const uses = c.kind === 'template' ? [] : usesOf(files.map((x) => x.content), c.slug, slugs)
      if (uses.length) note = `It uses ${uses.join(', ')}: add ${uses.length === 1 ? 'it' : 'them'} to components/uispace/ too (each is its own registry item).`
      const item = {
        slug: c.slug,
        title: c.title,
        description: c.description,
        kind: c.kind,
        framework: f,
        pro: c.pro,
        dependencies: d.install?.[f] ?? [],
        // In the CSS, as the CLIs do: a TypeScript entry file can't import a stylesheet without
        // a declaration for it (TypeScript 6 checks side-effect imports).
        setup: c.kind === 'primitive' ? [] : ['Add @import "@uispace/theme"; to your global stylesheet, once (or import \'@uispace/theme\' from a bundled entry file that allows CSS imports). If the project has another component library (shadcn/ui, Nuxt UI…), use "@uispace/theme/scoped" instead: it styles only uispace components'],
        files,
        usage: d.usage?.[f] ?? '',
        ...(note ? { note } : {}),
        ...(c.blocks ? { blocks: c.blocks } : {}),
        ...(uses.length ? { uses } : {}),
        props: d.props,
        events: d.events,
        docs: `${site}/c/${c.slug}/`,
        markdown: `${site}/c/${c.slug}/index.md`,
      }
      writeFileSync(join(dir, f, `${c.slug}.json`), JSON.stringify(item, null, 2))
    }
  }
  // The shadcn registries: the same files, in each CLI's format.
  buildShadcn(catalog, docs, out, site, (fw, c) => {
    const ext = SHADCN[fw].ext
    if (c.kind === 'primitive') return { files: [] }
    if (c.kind === 'template') {
      const page = read(join(root, 'registry/generated-templates', fw, `${c.slug}.${EXT[fw]}`))
      const content = read(join(root, 'registry/generated-templates/content', `${c.slug}.ts`))
      if (!page) return null
      // shadcn-vue places files by the folder they share (it has no target here, see SHADCN): a
      // Vue template's content sits beside the blocks so the two share only registry/uispace and
      // the page lands in components/uispace/templates/<slug>/ like everywhere else.
      if (fw === 'vue') return { files: [
        { name: `templates/${c.slug}/${SHADCN[fw].page}`, content: aliasBlocks(page).replace(/from '\.\/content'/g, `from '../../${c.slug}-content'`) },
        { name: `${c.slug}-content.ts`, content },
      ] }
      return { files: [
        { name: `templates/${c.slug}/${SHADCN[fw].page}`, content: aliasBlocks(page) },
        { name: `templates/${c.slug}/content.ts`, content },
      ] }
    }
    const content = read(join(root, 'registry/generated', fw, `${c.slug}.${ext}`))
    return content ? { files: [{ name: `${c.slug}.${ext}`, content }, ...partFiles(c.slug, fw)] } : null
  })
  return index.length
}
