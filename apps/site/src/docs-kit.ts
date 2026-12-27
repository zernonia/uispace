// What the docs pages are written with: snippets, headings, questions, links to read next. Kept
// apart from the pages, so opening one page doesn't fetch another's text.
import { smallPicture, type Entry } from './catalog'
import { icon, type IconName } from './icons'

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const FW: [string, string, string][] = [
  ['react', 'React', '#58c4dc'], ['vue', 'Vue', '#42b883'], ['svelte', 'Svelte', '#ff3e00'],
  ['solid', 'Solid', '#4f88c6'], ['angular', 'Angular', '#e23237'], ['web', 'Web Components', '#e0b63e'],
]

/** Questions and answers as the accordion the component pages use; the same pairs go in the page's JSON-LD (seo.ts). */
export const mark = (t: string) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>')
export const faqList = (pairs: [string, string][]) =>
  `<ui-accordion class="faq" data-slot="accordion" default-value="q0">${pairs.map(([q, a], i) => {
    const st = i === 0 ? 'data-open=""' : 'data-closed=""'
    return `<ui-accordion-item value="q${i}" data-slot="accordion-item" ${st}><ui-accordion-header><h3 data-slot="accordion-header" ${st}><ui-accordion-trigger><button type="button" data-slot="accordion-trigger" ${st} aria-expanded="${i === 0}">${mark(q)}${icon('chevron', 'faq-chevron')}</button></ui-accordion-trigger></h3></ui-accordion-header><ui-accordion-panel data-slot="accordion-panel"${i === 0 ? ' data-open=""' : ' hidden'}><p>${mark(a)}</p></ui-accordion-panel></ui-accordion-item>`
  }).join('')}</ui-accordion>`

export const snippet = (code: string, label: string, plain = false, raw = false) =>
  `<div class="snippet"${plain || raw ? ' data-plain' : ''}><div class="snippet-head"><span>${icon(plain ? 'terminal' : 'file')}${esc(label)}</span><button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-text="${esc(code)}">${icon('copy')}<span>Copy</span></button></div><pre class="code" tabindex="0"><code>${esc(code)}</code></pre></div>`

export const head = (title: string, lede: string) => `<header class="page-head"><h1>${title}</h1><p class="lede">${lede}</p></header>`
export const next = (links: [string, string, IconName, string][]) =>
  `<nav class="dp-next" aria-label="Read next">${links.map(([label, to, i, note]) => `<a href="${to}">${icon(i)}<span><b>${label}</b><small>${note}</small></span>${icon('arrow', 'dp-next-arrow')}</a>`).join('')}</nav>`

/** A component's card picture (pnpm shots), light and dark, for the pages that show components. */
export const thumb = (e: Entry) => {
  const tall = e.kind === 'block' || e.kind === 'template'
  if (!tall && !e.pic) return `<span class="dp-thumb-empty">${icon('sparkles')}</span>`
  return (['light', 'dark'] as const).map((s) => `<img class="shot-${s}" src="${smallPicture(e, s)}" alt="" loading="lazy" decoding="async">`).join('')
}

/** 2026-12-27 as 27 December 2026. */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const longDate = (d: string) => {
  const [y, m, day] = d.split('-').map(Number)
  return `${day} ${MONTHS[m - 1]} ${y}`
}
