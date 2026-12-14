// Shared build helper for the "How it works" figures (drawn with the Anatomy kit, MIT,
// vendored in ./kit). Each figure module exports build(theme) → { title, body, live, height }.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as k from './kit/iso-kit.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
export const OUT = join(HERE, '../../apps/site/public/how')

/** The kit as page script: its exports become plain functions the live code can call. */
export const kitScript = () => readFileSync(join(HERE, 'kit/iso-kit.mjs'), 'utf8').replace(/^export /gm, '')

/** The site's stone greys (site.css), so a figure sits on a component page like the rest
    of it. The page's live tokens (accent, type, text) are copied in by BRIDGE at load and
    whenever the parent's theme changes. */
const SITE = {
  dark: `--anatomy-page:#1c1917;--anatomy-card:#1c1917;--anatomy-paper:#221e1c;--anatomy-face:#2a2522;--anatomy-top:#2c2724;
    --anatomy-shade-0:#1a1715;--anatomy-shade-1:#1e1b19;--anatomy-shade-2:#221f1c;--anatomy-shade-3:#26221f;
    --anatomy-hi:#e7e5e4;--anatomy-mid:#78716c;--anatomy-lo:#4b4541;--anatomy-faint:#35302c;--anatomy-dot:#e7e5e4;--anatomy-halo:#0c0a09;`,
  light: `--anatomy-page:#fafaf9;--anatomy-card:#fafaf9;--anatomy-paper:#ffffff;`,
}
const PAGE = (theme) => `<style>
.iso[data-theme]{${SITE[theme]}}
html{color-scheme:${theme === 'light' ? 'light' : 'dark'}!important}
html,body{background:transparent!important}
.iso-page{width:100%!important;margin:0!important}
.iso-figure{margin:0}
.iso-plate{border-radius:var(--site-radius,10px)}
:focus-visible{outline:2px solid var(--anatomy-lit);outline-offset:2px}
</style>`
// Same-origin parent: take its tokens. The lit part is the accent (ink for lines, a soft
// tint for its faces); type and text are the site's.
const BRIDGE = `<script>(()=>{const sync=()=>{try{const s=getComputedStyle(parent.document.documentElement),b=document.body,v=(n)=>s.getPropertyValue(n).trim();if(!v('--accent'))return;
const set=(k,x)=>x&&b.style.setProperty(k,x);set('--anatomy-lit',v('--accent-ink'));set('--anatomy-text',v('--dim'));set('--anatomy-strong',v('--text'));set('--anatomy-muted',v('--faint'));
set('--anatomy-mono',v('--mono'));set('--site-radius',v('--radius'));b.style.fontFamily=v('--sans');
const lit=v('--accent');set('--anatomy-lit-top','color-mix(in oklab,'+lit+' 26%,var(--anatomy-top))');set('--anatomy-lit-shade','color-mix(in oklab,'+lit+' 18%,var(--anatomy-shade-2))')}catch{}};
addEventListener('DOMContentLoaded',()=>{sync();const slug=location.pathname.split('/').pop().replace(/(-light)?\\.html$/,''),post=()=>parent.postMessage({how:slug,h:document.documentElement.scrollHeight},'*');new ResizeObserver(post).observe(document.body);post()});addEventListener('message',(e)=>e.data==='us-theme'&&sync())})()</script>`

/** Writes <slug>.html and <slug>-light.html into the site's public/how folder. */
export function write(slug, build) {
  mkdirSync(OUT, { recursive: true })
  const sizes = {}
  let meta
  for (const theme of ['dark', 'light']) {
    const f = build(theme)
    meta = { title: f.title, lede: f.lede, ratio: f.ratio }
    const html = k.pageHtml({ title: f.title, theme, body: f.body, script: kitScript() + f.live })
      .replace('</head>', `${PAGE(theme)}${BRIDGE}</head>`)
    const file = join(OUT, theme === 'light' ? `${slug}-light.html` : `${slug}.html`)
    writeFileSync(file, html)
    sizes[theme] = html.length
  }
  console.log(`how/${slug}: ${Math.round(sizes.dark / 1024)} KB`)
  return meta
}

/** The site's list of figures (apps/site/data/how.json): title, the lede above the figure and
    the frame's first aspect ratio (the page then reports its real height). */
export function writeIndex(all) {
  const file = join(HERE, '../../apps/site/data/how.json')
  let had = {}
  try { had = JSON.parse(readFileSync(file, 'utf8')) } catch {}
  writeFileSync(file, JSON.stringify({ ...had, ...all }, null, 2) + '\n')
}

export { k }
