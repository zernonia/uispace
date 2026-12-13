// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Sidequest: a level editor's blog and changelog. Replace the posts and releases with yours.
import type { Release } from '@uispace/core/blocks/changelog-timeline'
export const nav = [{ id: 'editor', label: 'Editor' }, { id: 'blog', label: 'Blog' }, { id: 'changelog', label: 'Changelog' }, { id: 'discord', label: 'Discord' }]

export const posts = [
  { id: 'p1', title: 'How we made undo work across 40,000 tiles', excerpt: 'Command patterns broke at scale. Structural sharing and a very stubborn intern didn’t.', category: 'Engineering', date: '2026-12-02', minutes: 11, author: 'Mira Kovač', hue: 300 },
  { id: 'p2', title: 'The jam that shipped 212 levels in 48 hours', excerpt: 'Our community jam results, the three winners, and the level everyone is still stuck on.', category: 'Community', date: '2026-11-24', minutes: 6, author: 'Dev Patel', hue: 40 },
  { id: 'p3', title: 'Designing a pixel font you can read at 6px', excerpt: 'Eleven drafts, two lawsuits avoided, one font. The making of Sidequest Mono.', category: 'Design', date: '2026-11-15', minutes: 8, author: 'Yuki Mori', hue: 190 },
  { id: 'p4', title: 'Lua scripting is out of beta', excerpt: 'Triggers, timers and a debugger that pauses the game, not your browser.', category: 'Product', date: '2026-11-06', minutes: 4, author: 'Mira Kovač', hue: 140 },
  { id: 'p5', title: 'What 9,000 playtests taught us about difficulty', excerpt: 'Players forgive hard. They don’t forgive unfair. Here is how to tell which one you built.', category: 'Design', date: '2026-10-28', minutes: 13, author: 'Sam Okoro', hue: 10 },
  { id: 'p6', title: 'Exporting to Steam Deck, finally', excerpt: 'One button, a verified badge and the bug that only happened at 30% battery.', category: 'Engineering', date: '2026-10-19', minutes: 7, author: 'Dev Patel', hue: 260 },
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
