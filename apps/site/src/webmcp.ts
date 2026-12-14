// WebMCP on the docs site: a browser's own agent can search the catalog, read a component's
// page and drive the site (open a page, switch framework or theme) through tools the page
// registers with `document.modelContext`, instead of reading pixels. The same names as the
// uispace MCP server's tools where they do the same thing. Does nothing in a browser without
// WebMCP.
import type { Entry } from './catalog'

type Tool = {
  name: string
  description: string
  inputSchema: object
  annotations?: Record<string, boolean>
  execute: (input: Record<string, unknown>) => unknown
}
type Deps = {
  catalog: Entry[]
  navigate: (url: string) => void
  framework: () => string
  setFramework: (fw: string) => void
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']

export function siteTools({ catalog, navigate, framework, setFramework, setTheme }: Deps): Tool[] {
  const find = (slug: unknown) => catalog.find((c) => c.slug === String(slug ?? '').trim().toLowerCase())
  return [
    {
      name: 'search_components',
      description: 'Search uispace components, blocks, charts, maps and page templates by what they do ("pricing", "carousel", "map", "date picker"). Returns slug, title, kind and a one-line description for each match.',
      inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'What the component should do, in a few words.' }, kind: { type: 'string', enum: ['primitive', 'ui', 'animated', 'chart', 'map', 'block', 'template'], description: 'Keep one kind.' }, limit: { type: 'number', description: 'How many to return, 12 by default, 50 at most.' } }, required: ['query'] },
      annotations: { readOnlyHint: true },
      execute: ({ query, kind, limit }) => {
        const words = String(query ?? '').toLowerCase().split(/\s+/).filter(Boolean)
        const scored = catalog
          .filter((c) => !kind || c.kind === kind)
          .map((c) => {
            const name = `${c.title} ${c.slug}`.toLowerCase(), all = `${name} ${c.description} ${c.category ?? ''}`.toLowerCase()
            return { c, score: words.reduce((s, w) => s + (name.includes(w) ? 3 : all.includes(w) ? 1 : 0), 0) }
          })
          .filter((x) => x.score > 0 || !words.length)
          .sort((a, b) => b.score - a.score)
        return scored.slice(0, Math.min(50, Number(limit) || 12)).map(({ c }) => ({ slug: c.slug, title: c.title, kind: c.kind, description: c.description, url: `${location.origin}/c/${c.slug}/` }))
      },
    },
    {
      name: 'get_component',
      description: 'A uispace component by its slug: its page as Markdown (props, events, slots, keyboard map, usage) and where its files are for a framework. Use search_components first to find the slug.',
      inputSchema: { type: 'object', properties: { slug: { type: 'string' }, framework: { type: 'string', enum: FWS, description: 'Defaults to the framework the site is showing.' } }, required: ['slug'] },
      annotations: { readOnlyHint: true },
      execute: async ({ slug, framework: fw }) => {
        const c = find(slug)
        if (!c) return { error: `No component has the slug "${slug}". Use search_components.` }
        const f = FWS.includes(String(fw)) ? String(fw) : framework()
        const markdown = await fetch(`/c/${c.slug}/index.md`).then((r) => (r.ok ? r.text() : '')).catch(() => '')
        return { slug: c.slug, title: c.title, kind: c.kind, framework: f, markdown, files: `${location.origin}/r/${f}/${c.slug}.json`, install: f === 'react' ? `npx shadcn@latest add ${location.origin}/r/${c.slug}.json` : undefined }
      },
    },
    {
      name: 'open_page',
      description: 'Show a page of the uispace site to the person: a component by its slug, or a path like "/installation/", "/agents/" or "/browse/".',
      inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'A component slug.' }, path: { type: 'string', description: 'A site path, starting with "/".' }, section: { type: 'string', description: 'A section of a component page: installation, anatomy, usage, accessibility, demos, api.' } } },
      execute: ({ slug, path, section }) => {
        const c = slug ? find(slug) : null
        if (slug && !c) return { error: `No component has the slug "${slug}".` }
        const to = c ? `/c/${c.slug}/` : String(path ?? '')
        if (!to.startsWith('/') || to.startsWith('//')) return { error: 'Give a slug, or a path that starts with "/".' }
        navigate(to + (section ? `#${String(section).replace(/[^a-z-]/g, '')}` : ''))
        return { opened: to }
      },
    },
    {
      name: 'set_framework',
      description: 'Switch every preview and code sample on the site to one framework.',
      inputSchema: { type: 'object', properties: { framework: { type: 'string', enum: FWS } }, required: ['framework'] },
      execute: ({ framework: fw }) => {
        if (!FWS.includes(String(fw))) return { error: `One of: ${FWS.join(', ')}` }
        setFramework(String(fw))
        return { framework: fw }
      },
    },
    {
      name: 'set_theme',
      description: 'Show the site, and every preview, in light or dark.',
      inputSchema: { type: 'object', properties: { theme: { type: 'string', enum: ['light', 'dark', 'system'] } }, required: ['theme'] },
      execute: ({ theme }) => {
        if (!['light', 'dark', 'system'].includes(String(theme))) return { error: 'One of: light, dark, system' }
        setTheme(theme as 'light' | 'dark' | 'system')
        return { theme }
      },
    },
  ]
}

export function registerSiteTools(deps: Deps) {
  const tools = siteTools(deps)
  // For the Agents page's console, and for anyone poking at it in DevTools.
  ;(window as unknown as { uispaceTools?: Tool[] }).uispaceTools = tools
  const context = (document as unknown as { modelContext?: { registerTool: (tool: Tool) => Promise<void> | void } }).modelContext
  if (!context?.registerTool) return
  for (const tool of tools) {
    try {
      // Descriptions come from the catalog, which only we write; nothing here is consequential.
      void Promise.resolve(context.registerTool({ ...tool, annotations: { readOnlyHint: false, untrustedContentHint: false, consequentialHint: false, ...tool.annotations }, execute: async (input) => { try { return await tool.execute(input ?? {}) } catch (e) { return { error: e instanceof Error ? e.message : String(e) } } } })).catch(() => {})
    } catch { /* an older or stricter WebMCP: the site works without the tools */ }
  }
}
