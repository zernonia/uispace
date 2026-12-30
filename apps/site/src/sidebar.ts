// The sidebar as HTML. The build writes it into every page and the browser only marks the current
// link (syncSidebar in app.ts), so the site's script doesn't carry it: the dev server, which has no
// pre-rendered pages, fetches it once.
import { KINDS, type Entry } from './catalog'
import { icon, FW_DEFS, type IconName } from './icons'
import { PRO } from '../flags.mjs'
import { sidebarUtils } from './docs-utils'
import { FW_COLORS, REPO, esc, fwSwitch, href, kindIcon, seg, type Route } from './render'

export function sidebar(catalog: Entry[], route: Route) {
  const active = route.page === 'detail' ? route.slug : ''
  const doc = (label: string, to: string, on: boolean, i: IconName) => `<a class="side-link" href="${to}"${on ? ' aria-current="page"' : ''}>${icon(i)}<span>${label}</span></a>`
  const groups = KINDS.map((k) => {
    // The primitives: UI SDK's, then uispace components that also come as parts.
    const own = catalog.filter((c) => c.kind === k.id)
    // Listed again under Primitives, linking to their Parts section; their own group stays the current one.
    const also = k.id === 'primitive' ? catalog.filter((c) => c.parts) : []
    // The count is the group's own, the same as on its page.
    const items = [...own, ...also]
    const open = route.page === 'browse' ? route.kind === k.id : own.some((i) => i.slug === active)
    // uispace's own collapsible (UI SDK's, animated by @uispace/theme).
    return `<ui-collapsible class="side-group" data-slot="collapsible" data-kind="${k.id}"${open ? ' default-open data-open' : ''}>
      <ui-collapsible-trigger><button type="button" class="side-summary" data-slot="collapsible-trigger" aria-expanded="${open}"${open ? ' data-open' : ''}>${kindIcon(k.id)}<span>${k.label}</span><small>${own.length}</small></button></ui-collapsible-trigger>
      <ui-collapsible-panel data-slot="collapsible-panel"${open ? ' data-open' : ' hidden'}><div class="side-items"><a class="side-item side-all" href="${href.browse(k.id)}"${route.page === 'browse' && route.kind === k.id ? ' aria-current="page"' : ''}>${icon('browse')}<span>All ${esc(k.label.toLowerCase())}</span><small>${own.length}</small></a>${items
        .map((i) => `${i === also[0] ? '<p class="side-also">Also as parts</p>' : ''}${also.includes(i) ? `<a class="side-item" href="${href.detail(i.slug)}#parts" data-alias data-search="${esc(`${i.title} ${i.slug} ${k.label} parts`.toLowerCase())}">` : `<a class="side-item" href="${href.detail(i.slug)}" data-search="${esc(`${i.title} ${i.slug} ${k.label}`.toLowerCase())}"${i.slug === active ? ' aria-current="page"' : ''}>`}<span>${esc(i.title)}</span>${i.pro ? '<i class="tag-pro" data-slot="badge" data-variant="warning">PRO</i>' : ''}${i.parts ? '<i class="tag-parts" data-slot="badge" title="Also comes as parts">PARTS</i>' : ''}</a>`)
        .join('')}</div></ui-collapsible-panel>
    </ui-collapsible>`
  }).join('')
  // The utilities, one collapsible per group, like the component kinds above them.
  const utilGroup = `<div class="side-docs-items">${doc('Overview', '/utilities/', route.page === 'utilities', 'utils')}</div>${sidebarUtils(route.page === 'util' ? route.slug : '')}`
  return `${FW_DEFS}<div class="side-top">
    <a class="brand" href="/"><svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect class="bm-ring" x="1.5" y="1.5" width="29" height="29" rx="8.5" fill="none" stroke="currentColor" stroke-width="3"/><g class="bm-orbit"><rect class="bm-tile" style="--i:0;--c:${FW_COLORS.react}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/><rect class="bm-tile" style="--i:1;--c:${FW_COLORS.vue}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/><rect class="bm-tile" style="--i:2;--c:${FW_COLORS.svelte}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/><rect class="bm-tile" style="--i:3;--c:${FW_COLORS.solid}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/><rect class="bm-tile" style="--i:4;--c:${FW_COLORS.angular}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/><rect class="bm-tile" style="--i:5;--c:${FW_COLORS.web}" x="13.5" y="13.5" width="5" height="5" rx="1.5"/></g><rect class="bm-core" x="8" y="8" width="16" height="16" rx="4" fill="currentColor"/></svg><span class="brand-word"><span style="--i:0;--k:${FW_COLORS.react}">u</span><span style="--i:1;--k:${FW_COLORS.vue}">i</span><span style="--i:2;--k:${FW_COLORS.svelte}">s</span><span style="--i:3;--k:${FW_COLORS.solid}">p</span><span style="--i:4;--k:${FW_COLORS.angular}">a</span><span style="--i:5;--k:${FW_COLORS.web}">c</span><span style="--i:6;--k:${FW_COLORS.react}">e</span></span></a>
    <a class="gh" data-slot="button" data-variant="outline" data-size="sm" href="${REPO}" data-hq-event="github_click" aria-label="GitHub repository"><span class="gh-icon" aria-hidden="true"></span>GitHub</a>
  </div>
  <button type="button" class="side-search-btn" id="side-search" data-palette aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K">${icon('search', 'search-icon')}<span>Search…</span><kbd data-slot="kbd" data-shortcut>⌘K</kbd></button>
  <div class="side-fw"><span>Framework</span>${fwSwitch()}</div>
  <nav class="side-nav" aria-label="Site">
    <div class="side-section">
      <p class="side-heading">Get started</p>
      <div class="side-docs-items">
        ${doc('Introduction', '/introduction/', route.page === 'introduction', 'info')}
        ${doc('Installation', '/installation/', route.page === 'installation', 'install')}
        ${doc('Getting started', '/getting-started/', route.page === 'getting-started', 'steps')}
        ${doc('Guides', '/guides/', route.page === 'guides' || route.page === 'guide', 'docs')}
        ${doc('Philosophy', '/philosophy/', route.page === 'philosophy', 'compass')}
        ${doc('CLI', '/cli/', route.page === 'cli', 'terminal')}
        ${doc('Using with AI', '/ai/', route.page === 'ai', 'sparkles')}
        ${doc('Changelog', '/changelog/', route.page === 'changelog', 'history')}
        ${doc('Compatibility', '/compatibility/', route.page === 'compatibility', 'flask')}
        ${doc('Package sizes', '/package-sizes/', route.page === 'package-sizes', 'scale')}
        ${doc('shadcn/ui for all', '/compare/', route.page === 'compare', 'compass')}
        ${PRO ? doc('Pricing', '/pricing/', route.page === 'pricing', 'pricing') : ''}
      </div>
    </div>
    <p class="side-heading">Components</p>
    ${groups}
    <p class="side-heading">Utilities</p>
    ${utilGroup}
    <div class="side-section">
      <p class="side-heading">Handbook</p>
      <div class="side-docs-items">
        ${doc('Styling', '/styling/', route.page === 'styling', 'palette')}
        ${doc('CSS frameworks', '/css-frameworks/', route.page === 'css-frameworks', 'layers')}
        ${doc('Themes and modes', '/themes/', route.page === 'themes', 'sun')}
        ${doc('Theme studio', '/theme-studio/', route.page === 'theme-studio', 'sparkles')}
        ${doc('Dark mode', '/dark-mode/', route.page === 'dark-mode', 'scheme')}
        ${doc('Animation', '/animation/', route.page === 'animation', 'animated')}
        ${doc('Sound', '/sound/', route.page === 'sound', 'volume')}
        ${doc('Composition', '/composition/', route.page === 'composition', 'puzzle')}
        ${doc('Customization', '/customization/', route.page === 'customization', 'wrench')}
        ${doc('Core functions', '/core-functions/', route.page === 'core-functions', 'code')}
        ${doc('Map functions', '/map-functions/', route.page === 'map-functions', 'map')}
        ${doc('Scene functions', '/scene-functions/', route.page === 'scene-functions', 'webgl')}
        ${doc('Forms', '/forms/', route.page === 'forms', 'form')}
        ${doc('TypeScript', '/typescript/', route.page === 'typescript', 'braces')}
        ${doc('Dates and times', '/dates-and-times/', route.page === 'dates-and-times', 'calendar')}
        ${doc('Server rendering', '/server-rendering/', route.page === 'server-rendering', 'server')}
        ${doc('Accessibility', '/accessibility/', route.page === 'accessibility', 'a11y')}
      </div>
    </div>
    <div class="side-section">
      <p class="side-heading">For tools</p>
      <div class="side-docs-items">
        ${doc('Registry', '/registry/', route.page === 'registry', 'registry')}
        ${doc('llms.txt', '/llms-txt/', route.page === 'llms-txt', 'markdown')}
        ${doc('Agents', '/agents/', route.page === 'agents', 'bot')}
        ${doc('Agent skill', '/skill/', route.page === 'skill', 'browse')}
        ${doc('Polish skill', '/polish/', route.page === 'polish', 'sparkles')}
        ${doc('CSS skill', '/css-skill/', route.page === 'css-skill', 'layers')}
        ${doc('Port skill', '/port-skill/', route.page === 'port-skill', 'puzzle')}
      </div>
    </div>
  </nav>
  <div class="side-bottom">
    ${PRO ? `<a class="side-pro" href="/pricing/">${icon('gem')} Get Pro <b>$99 lifetime</b></a>` : ''}
    ${seg('Theme', 'theme-choice', [['light', 'Light', 'sun'], ['dark', 'Dark', 'moon'], ['system', 'Auto', 'monitor']], 'system', 'theme-switch')}
    <button type="button" class="theme-custom" data-theme-panel-toggle aria-expanded="false" aria-controls="theme-panel">${icon('palette')}<span>Customize theme</span><i class="theme-dot" aria-hidden="true"></i></button>
    <button type="button" class="theme-custom sound-switch" data-sound-switch data-sound="off" aria-pressed="false">${icon('volume')}<span>Sound</span><b data-sound-state>Off</b></button>
    <div class="theme-panel" id="theme-panel" data-theme-panel role="dialog" aria-label="Theme" hidden></div>
  </div>`
}
