// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Sidequest: a level editor's blog and changelog. Replace the posts and releases with yours.
import type { FeaturedPost } from '@uispace/core/blocks/blog-featured'
import type { Release } from '@uispace/core/blocks/changelog-timeline'
export const nav = [{ id: 'editor', label: 'Editor' }, { id: 'blog', label: 'Blog' }, { id: 'changelog', label: 'Changelog' }, { id: 'discord', label: 'Discord' }]

// Covers are little levels, drawn from a seed. Swap them for your own pictures: any URL works.
const level = (seed: number, sky: string, far: string, earth: string, grass: string, spark: string) => {
  const W = 40, H = 25
  const rnd = (n: number) => { const v = Math.sin(seed * 91.7 + n * 47.3) * 9631.7; return v - Math.floor(v) }
  const out: string[] = []
  const put = (x: number, y: number, w: number, h: number, c: string) => out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`)
  put(0, 0, W, H, sky)
  for (let i = 0; i < 16; i++) put(Math.floor(rnd(i) * W), Math.floor(rnd(i + 40) * 12), 1, 1, spark)
  for (let x = 0; x < W; x += 2) { const h = Math.round(8 + Math.sin(x / 5 + seed) * 3 + rnd(x) * 2); put(x, H - 4 - h, 2, h, far) }
  let top = 19
  for (let x = 0; x < W; x += 4) {
    if (x > 6 && rnd(x + 90) < 0.16) continue
    top = Math.min(21, Math.max(15, top + Math.round(rnd(x + 200) * 4 - 2)))
    put(x, top, 4, H - top, earth); put(x, top, 4, 1, grass)
    if (rnd(x + 300) < 0.4) { put(x + 1, top - 3, 1, 3, earth); put(x, top - 5, 3, 3, grass) }
    if (rnd(x + 400) < 0.45) put(x + 2, top - 7, 1, 1, spark)
  }
  for (let i = 0; i < 3; i++) { const x = 4 + Math.floor(rnd(i + 500) * 28), y = 7 + i * 3; put(x, y, 6, 1, grass); put(x, y + 1, 6, 1, earth); put(x + 2, y - 2, 1, 1, spark) }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="960" height="600" shape-rendering="crispEdges">${out.join('')}</svg>`)}`
}

export const lead: FeaturedPost[] = [
  { id: 'l1', title: 'The jam that shipped 212 levels in 48 hours', excerpt: 'Three winners, one level everyone is still stuck on, and what we changed in the editor the Monday after.', category: 'Community', date: 'Nov 24', minutes: 6, author: 'Dev Patel', hue: 298, image: level(7, '#241a4a', '#3d2c78', '#53318f', '#c18cff', '#ffe08a') },
  { id: 'l2', title: 'How we made undo work across 40,000 tiles', excerpt: 'Command patterns broke at scale. Structural sharing and a very stubborn intern didn’t.', category: 'Engineering', date: 'Dec 2', minutes: 11, author: 'Mira Kovač', hue: 260, image: level(3, '#12283f', '#1d4a66', '#24586b', '#6fe0c2', '#f7f3c8') },
  { id: 'l3', title: 'What 9,000 playtests taught us about difficulty', excerpt: 'Players forgive hard. They don’t forgive unfair.', category: 'Design', date: 'Oct 28', minutes: 13, author: 'Sam Okoro', hue: 20, image: level(12, '#3d1730', '#6b2442', '#7d2f3f', '#ff9a6b', '#ffe3a3') },
]

export const posts = [
  { id: 'p3', title: 'Designing a pixel font you can read at 6px', excerpt: 'Eleven drafts, two lawsuits avoided, one font. The making of Sidequest Mono.', category: 'Design', date: '2026-11-15', minutes: 8, author: 'Yuki Mori', hue: 190, image: level(5, '#0f2f3a', '#17505c', '#1c6470', '#8df0e0', '#ffffff') },
  { id: 'p4', title: 'Lua scripting is out of beta', excerpt: 'Triggers, timers and a debugger that pauses the game, not your browser.', category: 'Product', date: '2026-11-06', minutes: 4, author: 'Mira Kovač', hue: 140, image: level(9, '#14321f', '#1f5232', '#2a6a3b', '#b4f07a', '#fff2a8') },
  { id: 'p6', title: 'Exporting to Steam Deck, finally', excerpt: 'One button, a verified badge and the bug that only happened at 30% battery.', category: 'Engineering', date: '2026-10-19', minutes: 7, author: 'Dev Patel', hue: 260, image: level(14, '#1c1f4d', '#30358a', '#3c3f9c', '#9fb0ff', '#ffd6f2') },
  { id: 'p7', title: 'A tileset is a sentence', excerpt: 'Why we draw corners first, and how nine tiles can say “cave” or “kitchen”.', category: 'Design', date: '2026-10-07', minutes: 9, author: 'Yuki Mori', hue: 90, image: level(21, '#38301a', '#5e4f24', '#73602b', '#f2d06b', '#fffbe0') },
  { id: 'p8', title: 'Meet the level everyone screenshots', excerpt: 'Pocket Harbour took Ana four evenings. She walks through every trick in it.', category: 'Community', date: '2026-09-29', minutes: 5, author: 'Dev Patel', hue: 210, image: level(26, '#0e2a4d', '#164a80', '#1b5c96', '#7fd0ff', '#ffe08a') },
  { id: 'p9', title: 'Saving a map the size of a city', excerpt: 'Chunks, a journal and the power cut that proved they work.', category: 'Engineering', date: '2026-09-18', minutes: 12, author: 'Mira Kovač', hue: 330, image: level(31, '#3c1440', '#65236b', '#7a2c78', '#ff9ce8', '#c9f7ff') },
]

export const releases: Release[] = [
  { id: 'v32', version: 'v3.2', date: '2026-12-08', title: 'Multiplayer editing', tag: 'new', changes: ['Edit the same level with up to eight people', 'Cursors, follow mode and per-layer locks', 'Comments pinned to tiles'] },
  { id: 'v31', version: 'v3.1', date: '2026-11-25', title: 'Lua scripting leaves beta', tag: 'improved', changes: ['Breakpoints that pause the game loop', 'Autocomplete for every built-in', 'Scripts hot-reload while you play'] },
  { id: 'v302', version: 'v3.0.2', date: '2026-11-18', title: 'Tile painting fixes', tag: 'fixed', changes: ['Flood fill no longer leaks through diagonals', 'Undo after resize restores the old bounds'] },
  { id: 'v30', version: 'v3.0', date: '2026-11-04', title: 'The new editor', tag: 'new', changes: ['Rewritten renderer, 4× faster on large maps', 'Infinite canvas with chunked saves', 'Steam Deck export'] },
]

export const footer = [
  { id: 'sidequest', title: 'Sidequest', links: ['Editor', 'Pricing', 'Showcase', 'Download'] },
  { id: 'learn', title: 'Learn', links: ['Docs', 'Lua API', 'Tutorials', 'Blog'] },
  { id: 'community', title: 'Community', links: ['Discord', 'Game jams', 'Changelog'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.170 298), oklch(0.8 0.170 298))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 298), oklch(0.2 0.05 298))",
  "--ui-ring": "light-dark(oklch(0.52 0.170 298 / 0.24), oklch(0.8 0.170 298 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.170 298 / 0.7), oklch(0.8 0.170 298 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "10px",
  "--ui-font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.170 298), oklch(0.8 0.170 298)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 298), oklch(0.2 0.05 298)); --ui-ring: light-dark(oklch(0.52 0.170 298 / 0.24), oklch(0.8 0.170 298 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.170 298 / 0.7), oklch(0.8 0.170 298 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 10px; --ui-font-sans: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
