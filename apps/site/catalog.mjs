// The site's catalogue: every component with its name, description, kind and API, read from
// the registry specs (and the UI SDK primitives list) at build time.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { execSync } from 'node:child_process'
import { PRO } from './flags.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../..')

// The everyday UI set (shadcn-style); the other open specs are motion components.
const UI = new Set(['alert', 'badge', 'breadcrumb', 'button-group', 'card', 'kbd', 'skeleton', 'spinner', 'loader', 'empty', 'item', 'aspect-ratio', 'native-select', 'relative-time', 'clipboard', 'status', 'announcement', 'data-table', 'qr-code', 'context-menu', 'prose', 'input-group', 'toggle-group', 'file-tree', 'kanban', 'tour', 'toc', 'timer', 'code-block', 'terminal', 'signature-pad', 'image-zoom', 'mini-calendar', 'credit-card', 'chat', 'limelight-nav', 'animated-tooltip', 'pin-list', 'editable', 'angle-slider', 'data-list', 'device-frame', 'audio-player', 'animated-beam', 'sidebar', 'prompt-input', 'reasoning', 'sources', 'notification-list', 'comment-thread', 'rating-summary', 'stat-card', 'file-upload', 'shortcut-list', 'agenda', 'weather-card', 'password-strength', 'reaction-bar', 'video-player', 'diff-viewer', 'json-viewer', 'log-viewer', 'api-key', 'color-palette', 'onboarding-checklist', 'invite-form', 'member-list', 'usage-meter', 'order-summary', 'product-card', 'notification-bell', 'settings-list', 'uptime-bars', 'commit-list', 'deploy-pipeline', 'event-ticket', 'live-cursors', 'browser-tabs', 'emoji-picker', 'ratio-slider', 'blossom-picker', 'flow-canvas', 'sketch-canvas', 'zoom-pan', 'photo-cropper', 'grid-layout', 'transform-box', 'wheel-picker', 'masked-input', 'barcode', 'schedule-editor', 'phone-input', 'mention-input', 'filter-builder', 'tool-call', 'agent-run', 'streaming-message', 'inline-citation', 'voice-input', 'persona', 'persona-group', 'event-calendar', 'data-grid', 'gantt-chart', 'org-chart', 'rich-text', 'pdf-viewer', 'waveform-trimmer', 'masonry', 'virtual-list', 'slide-to-confirm', 'number-scrubber', 'image-annotator', 'clip-timeline', 'curve-editor', 'gradient-editor', 'photo-editor', 'media-upload'])
// Charts get their own shelf.
const CHARTS = new Set(['bar-chart', 'line-chart', 'donut-chart', 'area-chart', 'column-chart', 'radar-chart', 'radial-bar-chart', 'gauge-chart', 'pie-chart', 'scatter-chart', 'heatmap-chart', 'funnel-chart', 'bar-list', 'sparkline', 'sankey-chart', 'treemap-chart', 'sunburst-chart', 'composed-chart', 'waterfall-chart', 'candlestick-chart', 'box-plot-chart', 'pyramid-chart', 'range-area-chart', 'brush-area-chart'])
// Maps get their own shelf.
const MAPS = new Set(['choropleth-map', 'flow-map', 'globe-map', 'dot-map', 'tile-map', 'route-map', 'cluster-map', 'geojson-map', 'heatmap-map'])
// Newer kinds sort first when dates tie (e.g. a shallow clone).
const RANK = { template: -1, block: 0, chart: 0.5, map: 0.6, ui: 1, three: 2, webgl: 3, animated: 4, primitive: 5 }

// Acronyms keep their capitals wherever they sit in the name (JSON viewer, API key, AI chat).
const ACRONYMS = /\b(json|api|ai|qr|dna|cta|faq|svg|csv|url|kpi|otp|pdf)\b/gi
const title = (slug) => slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()).replace(ACRONYMS, (w) => w.toUpperCase()).replace(/\bjulia\b/i, 'Julia').replace(/^Toc$/, 'Table of contents').replace(/^Heatmap map$/, 'Heat map')

let dates
function added(path) {
  if (!dates) {
    dates = new Map()
    try {
      // One git call: the commit that added each spec file.
      const log = execSync('git log --diff-filter=A --name-only --format=@%aI -- registry', { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      let at = ''
      for (const line of log.split('\n')) {
        if (line.startsWith('@')) at = line.slice(1)
        else if (line.trim() && !dates.has(line.trim())) dates.set(line.trim(), at)
      }
    } catch {}
  }
  return dates.get(path) ?? ''
}

async function specs(dir, pro) {
  const out = []
  for (const slug of readdirSync(dir)) {
    const file = join(dir, slug, `${slug}.spec.mjs`)
    if (!existsSync(file)) continue
    const spec = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default
    // Scenes: Pro ones in packages/pro, open ones in packages/scenes. Three.js if built on threeEffect.
    const scene = pro || spec.controller?.from?.startsWith('@uispace/scenes/')
    const src = join(root, pro ? 'packages/pro/src' : 'packages/scenes/src', `${slug}.ts`)
    const kind = scene ? (existsSync(src) && /three\/effect'/.test(readFileSync(src, 'utf8')) ? 'three' : 'webgl') : spec.block ? 'block' : CHARTS.has(slug) ? 'chart' : MAPS.has(slug) ? 'map' : UI.has(slug) ? 'ui' : 'animated'
    out.push({
      slug,
      name: spec.name,
      title: title(slug),
      description: spec.description,
      kind,
      ...(spec.block ? { category: spec.block } : {}),
      // Also comes as parts (a Root and parts you arrange): listed with the primitives too.
      ...(spec.parts ? { parts: true } : {}),
      pro,
      added: added(`registry/${pro ? 'pro/' : ''}${slug}/${slug}.spec.mjs`),
      props: spec.props.map((p) => ({ name: p.name, type: p.type, optional: !!p.optional })),
      events: spec.events.map((e) => ({ name: e.name, type: e.type })),
      slots: spec.slots.map((s) => ({ name: s.name, arg: s.arg?.type ?? null })),
    })
  }
  return out
}

export async function buildCatalog() {
  const primitives = JSON.parse(readFileSync(join(here, 'data/primitives.json'), 'utf8'))
  const list = [
    ...(await specs(join(root, 'registry'), false)),
    ...(await specs(join(root, 'registry/pro'), true)),
    ...Object.entries(primitives).map(([slug, description]) => ({ slug, name: slug, title: title(slug), description, kind: 'primitive', pro: false, added: '', props: [], events: [], slots: [] })),
  ]
  // Whole pages built from blocks (registry/templates.mjs).
  const templates = (await import(pathToFileURL(join(root, 'registry/templates.mjs')).href + `?t=${Date.now()}`)).default
  list.push(...templates.map((t) => ({ slug: t.slug, name: t.slug, title: t.title, description: t.description, kind: 'template', blocks: t.sections.map(([slug]) => slug), pro: t.sections.some(([, , o]) => o?.backdrop && existsSync(join(root, 'registry/pro', o.backdrop))), scenes: [...new Set(t.sections.map(([, , o]) => o?.backdrop).filter(Boolean))], added: '', props: [], events: [], slots: [] })))
  list.sort((a, b) => (b.added || '').localeCompare(a.added || '') || RANK[a.kind] - RANK[b.kind] || a.slug.localeCompare(b.slug))
  const heights = existsSync(join(here, 'public/shots/heights.json')) ? JSON.parse(readFileSync(join(here, 'public/shots/heights.json'), 'utf8')) : {}
  for (const e of list) if (e.kind === 'block' && heights[e.slug]) e.h = heights[e.slug]
  const phone = existsSync(join(here, 'public/shots/heights-phone.json')) ? JSON.parse(readFileSync(join(here, 'public/shots/heights-phone.json'), 'utf8')) : {}
  for (const e of list) if (e.kind === 'block' && phone[e.slug]) e.hm = phone[e.slug]
  // Component pictures (pnpm shots): each one's size, for the card.
  const pics = existsSync(join(here, 'public/shots/sizes.json')) ? JSON.parse(readFileSync(join(here, 'public/shots/sizes.json'), 'utf8')) : {}
  for (const e of list) if (pics[e.slug]) e.pic = pics[e.slug]
  // Anatomy drawings (scripts/anatomy.mjs): each one's size, so the page can reserve it.
  const drawings = existsSync(join(here, 'public/anatomy/index.json')) ? JSON.parse(readFileSync(join(here, 'public/anatomy/index.json'), 'utf8')) : {}
  for (const e of list) if (drawings[e.slug]) e.anat = [drawings[e.slug].w, drawings[e.slug].h]
  // Keyboard maps (registry/docs): how many bindings each component documents, for the
  // Accessibility page.
  const written = (await import(pathToFileURL(join(root, 'registry/docs/index.mjs')).href + `?t=${Date.now()}`)).default
  for (const e of list) if (written[e.slug]?.keys?.length) e.keys = written[e.slug].keys.length
  // Without Pro on the site, every Pro entry (scenes and the templates on them) stays out of the
  // pages, search, registry, llms.txt and sitemap.
  return PRO ? list : list.filter((e) => !e.pro)
}
