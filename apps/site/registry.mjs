// The machine-readable registry, written into the site at build time:
//   /r/index.json                  every component, block and template
//   /r/<framework>/<slug>.json     one item: dependencies, the files to add, usage, docs
//   /r/<slug>.json                 React items in shadcn's registry-item format, so
//                                  `npx shadcn add <site>/r/<slug>.json` works
// The MCP server (worker.ts) and "Copy for AI" read the same files.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const EXT = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '')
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
  writeFileSync(join(dir, 'index.json'), JSON.stringify({ name: 'uiverse', homepage: site, frameworks: FWS, items: index }, null, 2))

  for (const c of catalog) {
    const d = docs[c.slug]
    if (!d) continue
    for (const f of FWS) {
      let files = []
      let note = ''
      if (c.kind === 'template') {
        files = [
          { path: PAGE[f], content: read(join(root, 'registry/generated-templates', f, `${c.slug}.${EXT[f]}`)) },
          { path: 'content.ts', content: read(join(root, 'registry/generated-templates/content', `${c.slug}.ts`)) },
        ]
        note = `Also add these blocks to components/uiverse/: ${c.blocks.join(', ')} (each is its own registry item).`
      } else if (c.kind === 'primitive') {
        note = 'A UI SDK primitive: install the packages and use the parts as in usage; @uiverse/theme styles them.'
      } else if (c.pro) {
        note = 'A uiverse Pro component: the source comes with a licence (see /pricing/). Usage is shown here.'
      } else {
        const content = read(join(root, 'registry/generated', f, `${c.slug}.${EXT[f]}`))
        if (content) files = [{ path: `components/uiverse/${c.slug}.${EXT[f]}`, content }]
      }
      const item = {
        slug: c.slug,
        title: c.title,
        description: c.description,
        kind: c.kind,
        framework: f,
        pro: c.pro,
        dependencies: d.install?.[f] ?? [],
        setup: c.kind === 'primitive' ? [] : ["import '@uiverse/theme' once, in your app's entry file"],
        files,
        usage: d.usage?.[f] ?? '',
        ...(note ? { note } : {}),
        ...(c.blocks ? { blocks: c.blocks } : {}),
        props: d.props,
        events: d.events,
        docs: `${site}/c/${c.slug}/`,
        markdown: `${site}/c/${c.slug}/index.md`,
      }
      writeFileSync(join(dir, f, `${c.slug}.json`), JSON.stringify(item, null, 2))
      // shadcn's registry-item format, for React.
      if (f === 'react' && files.length && c.kind !== 'template') {
        writeFileSync(join(dir, `${c.slug}.json`), JSON.stringify({
          $schema: 'https://ui.shadcn.com/schema/registry-item.json',
          name: c.slug,
          type: c.kind === 'block' ? 'registry:block' : 'registry:ui',
          title: c.title,
          description: c.description,
          dependencies: item.dependencies,
          files: files.map((x) => ({ path: x.path, content: x.content, type: c.kind === 'block' ? 'registry:block' : 'registry:ui', target: x.path })),
          docs: `Import '@uiverse/theme' once in your app. Docs: ${site}/c/${c.slug}/`,
        }, null, 2))
      }
    }
  }
  return index.length
}
