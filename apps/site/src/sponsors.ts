// The Sponsors card under "On this page". Add a sponsor here and it shows on every page with
// an outline: `logo` is a file in public/sponsors (an SVG or a wide PNG), `logoDark` the one for
// dark mode if the first can't be read there. Without a logo, the name is set as text.
import { icon } from './icons'

export interface Sponsor {
  name: string
  url: string
  logo?: string
  logoDark?: string
}

export const SPONSOR_URL = 'https://github.com/sponsors/zernonia'

export const SPONSORS: Sponsor[] = []

const mark = (s: Sponsor) =>
  s.logo
    ? `<img src="${s.logo}" alt="${s.name}" decoding="async"${s.logoDark ? ' data-light' : ''}>${s.logoDark ? `<img src="${s.logoDark}" alt="${s.name}" decoding="async" data-dark>` : ''}`
    : `<b>${s.name}</b>`

export function sponsorCard(sponsors = SPONSORS) {
  return `<section class="toc-sponsors" aria-label="Sponsors"><p class="toc-title">${icon('heart')}Sponsors</p>${
    sponsors.length
      ? `<div class="sp-list">${sponsors.map((s) => `<a class="sp-logo" href="${s.url}" target="_blank" rel="sponsored noopener" data-sponsor="${s.name}">${mark(s)}</a>`).join('')}</div><a class="sp-more" href="${SPONSOR_URL}" target="_blank" rel="noopener" data-sponsor="become">Become a sponsor</a>`
      : `<a class="sp-empty" href="${SPONSOR_URL}" target="_blank" rel="noopener" data-sponsor="become"><b>Become a sponsor</b><span>Help keep uispace free and open source. Your logo could be here.</span></a>`
  }</section>`
}
