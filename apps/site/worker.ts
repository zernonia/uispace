import { itemText } from './prompt'
import { fwPage, serveFwPage } from './fw-pages'
import { picks, PickCounter, type PicksEnv } from './picks'

// The site's Worker: static assets for every page, plus a remote MCP server at /mcp so AI
// coding agents can search uispace and pull a component's files straight into a project.
// It speaks MCP's Streamable HTTP transport without sessions: each POST carries one JSON-RPC
// message (or a batch) and gets JSON back. The data is the static registry in /r/.
// /vue/<component>/ and the other frameworks' addresses are made from the /c/ pages (fw-pages.ts).
// /api/picks counts the framework picks shown on the home page (picks.ts).

interface Env extends PicksEnv {
  ASSETS: { fetch(request: Request): Promise<Response> }
}

type Json = Record<string, any>
interface Item { slug: string; title: string; description: string; kind: string; category?: string; blocks?: string[]; pro: boolean; docs: string }

const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const KINDS = ['primitive', 'ui', 'block', 'template', 'chart', 'map', 'animated', 'three', 'webgl']
const VERSION = '1.0.0'
const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05']

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, mcp-session-id, mcp-protocol-version, authorization',
  'access-control-expose-headers': 'mcp-session-id',
}

const TOOLS = [
  {
    name: 'search_components',
    title: 'Search uispace',
    description: 'Find uispace components, page blocks, charts, maps and full-page templates by what they do. Returns slugs to pass to get_component. Leave the query empty to list everything of a kind.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to match against names and descriptions, e.g. "pricing slider", "testimonial", "drag to dismiss".' },
        kind: { type: 'string', enum: KINDS, description: 'Only this kind: primitive, ui, block, template, chart, map, animated (motion), three or webgl.' },
        limit: { type: 'number', description: 'Most results to return (default 20).' },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'get_component',
    title: 'Get a component',
    description: 'Everything needed to add one uispace component, block or template to a project in a given framework: packages to install, setup, the files to write (path and full content), a usage example, and its props and events.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'The slug from search_components, e.g. "pricing-slider".' },
        framework: { type: 'string', enum: FRAMEWORKS, description: 'The project\'s framework (default react).' },
      },
      required: ['slug'],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'get_setup',
    title: 'Set up uispace',
    description: 'How to add uispace to a project in a given framework: the packages, the one-time theme import, and how components are copied in.',
    inputSchema: {
      type: 'object',
      properties: { framework: { type: 'string', enum: FRAMEWORKS, description: 'The project\'s framework (default react).' } },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
]

const INSTRUCTIONS = 'uispace is one set of components, blocks, charts, maps and page templates for React, Vue, Svelte, Solid, Angular and Web Components. Use search_components to find one, then get_component with the project\'s framework to get its files. Write each file at the path given, install the listed packages, and import \'@uispace/theme\' once. Templates list the blocks they use: fetch each block too.'

async function asset<T>(env: Env, origin: string, path: string): Promise<T | null> {
  const res = await env.ASSETS.fetch(new Request(new URL(path, origin)))
  if (!res.ok) return null
  try {
    return (await res.json()) as T
  } catch {
    return null
  }
}

const text = (t: string, isError = false) => ({ content: [{ type: 'text', text: t }], ...(isError ? { isError: true } : {}) })

function score(item: Item, words: string[]) {
  const hay = `${item.slug} ${item.title} ${item.category ?? ''} ${item.kind} ${item.description}`.toLowerCase()
  let s = 0
  for (const w of words) {
    if (item.slug.includes(w) || item.title.toLowerCase().includes(w)) s += 3
    else if (hay.includes(w)) s += 1
    else return 0
  }
  return s
}

async function callTool(env: Env, origin: string, name: string, args: Json) {
  const fw = FRAMEWORKS.includes(args.framework) ? args.framework : 'react'
  if (name === 'search_components') {
    const index = await asset<{ items: Item[] }>(env, origin, '/r/index.json')
    if (!index) return text('The registry is not available right now.', true)
    const words = String(args.query ?? '').toLowerCase().split(/\s+/).filter(Boolean)
    const limit = Math.max(1, Math.min(100, Number(args.limit) || 20))
    let list = index.items.filter((i) => !args.kind || i.kind === args.kind)
    if (words.length) list = list.map((i) => [i, score(i, words)] as const).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).map(([i]) => i)
    if (!list.length) return text(`Nothing matches "${args.query ?? ''}". Try fewer or broader words, or search by kind.`)
    const lines = list.slice(0, limit).map((i) => `- ${i.slug} (${i.kind}${i.category ? `, ${i.category}` : ''}${i.pro ? ', Pro' : ''}): ${i.title}. ${i.description}`)
    return text(`${list.length} found${list.length > limit ? `, showing ${limit}` : ''}:\n${lines.join('\n')}\n\nCall get_component with a slug and the project's framework to get its files.`)
  }
  if (name === 'get_component') {
    const slug = String(args.slug ?? '').trim().toLowerCase()
    if (!/^[a-z0-9-]+$/.test(slug)) return text('Give the slug from search_components, e.g. "pricing-slider".', true)
    const item = await asset<Json>(env, origin, `/r/${fw}/${slug}.json`)
    if (!item) return text(`No uispace component called "${slug}". Use search_components to find the slug.`, true)
    return text(itemText(item, fw))
  }
  if (name === 'get_setup') {
    const lines = [
      `# uispace in ${fw}`,
      `1. Install: npm install @uispace/core @uispace/theme animejs${fw === 'web' ? ' @uispace/web' : ''}`,
      "2. Import the theme once, in your app's entry file: import '@uispace/theme'. It styles only uispace components, so it is safe beside shadcn/ui, Nuxt UI, MUI and others. If uispace is the page's only library, or you write UI SDK primitives by hand, put data-us on <html> so the theme dresses the whole page.",
      `   Recommended: ship only the CSS the project uses. ${fw === 'vue' ? "In Nuxt add postcss: { plugins: { '@uispace/theme/postcss': {} } } to nuxt.config.ts; with plain Vite" : 'In the project root'} create .postcssrc.json with { "plugins": { "@uispace/theme/postcss": {} } }, or add that plugin to the PostCSS config there is. Leave the theme import as it is.`,
      '3. Add components with get_component: write each file it returns (they go in components/uispace/). The files are yours to edit; behaviour lives in @uispace/core.',
      '4. Theme with CSS variables: --ui-primary, --ui-radius, --ui-background and friends. Add data-us-scheme="dark" to any element to force dark mode inside it.',
      `Docs: ${origin}/installation/`,
    ]
    return text(lines.join('\n'))
  }
  return null
}

async function handle(env: Env, origin: string, msg: Json): Promise<Json | null> {
  const { id, method, params } = msg ?? {}
  const reply = (result: Json) => ({ jsonrpc: '2.0', id, result })
  const fail = (code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } })
  if (msg?.jsonrpc !== '2.0' || typeof method !== 'string') return fail(-32600, 'Invalid request')
  // Notifications get no reply.
  if (id === undefined || id === null) return null
  switch (method) {
    case 'initialize': {
      const asked = params?.protocolVersion
      return reply({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'uispace', title: 'uispace components', version: VERSION },
        instructions: INSTRUCTIONS,
      })
    }
    case 'ping':
      return reply({})
    case 'tools/list':
      return reply({ tools: TOOLS })
    case 'tools/call': {
      const result = await callTool(env, origin, params?.name, params?.arguments ?? {})
      return result ? reply(result) : fail(-32602, `Unknown tool: ${params?.name}`)
    }
    case 'resources/list':
      return reply({ resources: [] })
    case 'prompts/list':
      return reply({ prompts: [] })
    default:
      return fail(-32601, `Method not found: ${method}`)
  }
}

async function mcp(request: Request, env: Env) {
  const origin = new URL(request.url).origin
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  // No server-initiated stream and no sessions to end.
  if (request.method === 'GET' || request.method === 'DELETE') return new Response('Method Not Allowed', { status: 405, headers: { ...CORS, allow: 'POST, OPTIONS' } })
  if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: CORS })
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, { status: 400, headers: CORS })
  }
  const batch = Array.isArray(body)
  const replies = (await Promise.all((batch ? body : [body]).map((m) => handle(env, origin, m as Json)))).filter(Boolean)
  if (!replies.length) return new Response(null, { status: 202, headers: CORS })
  return Response.json(batch ? replies : replies[0], { headers: CORS })
}

/** Nothing at this address. Said for now only: for a moment after a deploy a new file can be
 *  missing where it is asked for, and _headers would have the browser keep that answer for a year. */
async function missing(request: Request, env: Env) {
  const headers = { 'cache-control': 'no-store' }
  if (/^\/(assets|fonts|shots|anatomy|demo|og)\//.test(new URL(request.url).pathname)) return new Response('Not found', { status: 404, headers })
  const page = await env.ASSETS.fetch(new Request(new URL('/404', request.url)))
  return new Response(request.method === 'HEAD' ? null : page.body, { status: 404, headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === '/mcp' || pathname === '/mcp/') return mcp(request, env)
    if (pathname === '/api/picks') return picks(request, env)
    const at = fwPage(pathname)
    const got = at && (request.method === 'GET' || request.method === 'HEAD') ? await serveFwPage(request, env.ASSETS, at) : await env.ASSETS.fetch(request)
    return got.status === 404 ? missing(request, env) : got
  },
}

export { handle, callTool, PickCounter }
