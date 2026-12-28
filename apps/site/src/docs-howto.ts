// The guides: how to build one thing people search for, from an empty file to the version running at
// the top of the page. The code printed is the code running (apps/playground/src/guides, through
// data/guides.json, pnpm site-data), in the framework the visitor picked.
import { icon, type IconName } from './icons'
import { esc, faqList, FW, head, next, snippet } from './docs-kit'
import { PAGE_FAQ } from './seo'
import { CLI_FWS, cliCommand } from './render'
import data from '../data/guides.json'

const FWS = FW.map(([id]) => id)
const NAME = Object.fromEntries(FW.map(([id, name]) => [id, name]))
const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const perFw = (make: (f: string) => string) => FWS.map((f) => `<div data-fw-code="${f}">${make(f)}</div>`).join('')

interface Guide {
  slug: string
  /** In the list, the sidebar and the palette. */
  name: string
  icon: IconName
  title: string
  lede: string
  meta: { title: string; description: string }
  /** The component it is built on, the packages it needs beside uispace's, and its file's name per framework. */
  component: string
  packages: string
  file: string
  shared: string
  /** The way data goes round, drawn under the live example. */
  flow: [IconName, string, string][]
  flowNote: string
  data: string
  use: string
  further: [string, string][]
  faq: [string, string][]
  next: [string, string, IconName, string][]
}

export const GUIDES: Guide[] = [
  {
    slug: 'kanban-board', name: 'Build a kanban board', icon: 'layers', component: 'kanban', packages: '', file: 'board', shared: 'board.ts',
    title: 'How to build a kanban board',
    lede: 'A drag and drop board that adds cards and is still there after a reload. The dragging, the keyboard moves and the springs come with the component; you write about thirty lines around it. Pick your framework and the code follows.',
    meta: { title: 'How to build a kanban board in React, Vue, Svelte or Angular | uispace', description: 'Build a drag and drop kanban board that adds cards and remembers its order, step by step. Working code for React, Vue, Svelte, Solid, Angular and Web Components, with keyboard support and no extra drag and drop library.' },
    flow: [['package', 'Your data', 'columns and their cards'], ['layers', 'Kanban', 'draws them, handles the drag'], ['events', 'move', 'card, column, index']],
    flowNote: 'The board is a loop. Your data goes in as <code>columns</code>; a drop comes back as one <code>move</code> event, which you apply to the data and save.',
    data: 'A board is a list of columns, each with its cards. A <code>move</code> event says which card was dropped, in which column and at which place, so applying it is a filter and a splice. This file has no framework in it: swap <code>localStorage</code> for a request to your server and the rest stays as it is.',
    use: 'Keep the columns in state, pass them to the kanban, and save on every move. A card that is added goes through the same path.',
    further: [
      ['Save to a server', 'In <code>save</code>, send the columns, or only the move, with <code>fetch</code>. The component has already moved the card, so nobody waits for the reply; put the old columns back if it fails.'],
      ['Draw your own cards', 'The <code>card</code> and <code>header</code> slots draw each card and column head. <a href="/c/kanban/#demo-your-own-cards">See one running</a>.'],
      ['Start from a whole board', 'The <a href="/c/kanban-board/">Kanban board</a> block adds the people on it, counts and progress.'],
    ],
    faq: [
      ['Do I need a drag and drop library for a kanban board?', 'Not with this component. Dragging with a mouse or a finger, moving with the keyboard and the animation are in its controller, which is the same in every framework.'],
      ['Can people move cards with the keyboard?', 'Yes. Focus a card, press Space to pick it up, move it with the arrow keys and press Space again to drop it. Escape puts it back.'],
      ['How do I save the order of a kanban board?', 'Listen to the `move` event. It has the card, the column it left, the column it landed in and its new index. Apply it to your data and store that.'],
      ['Does it work with server rendering?', 'Yes. The example reads saved data after mounting, because a server has no localStorage. If your data comes from a server, pass it in from the start.'],
    ],
    next: [['Kanban', '/c/kanban/', 'layers', 'Props, events, slots and every example'], ['Sortable list', '/c/sortable-list/', 'browse', 'The same dragging in one column'], ['Build a store locator', '/guides/store-locator/', 'map', 'A searchable list and a map']],
  },
  {
    slug: 'heat-map', name: 'Add a heat map', icon: 'map', component: 'heatmap-map', packages: 'maplibre-gl@5', file: 'quakes', shared: 'quakes.ts',
    title: 'How to add a heat map to a page',
    lede: 'This week’s earthquakes, live, as heat on a real map. Zoom in and the heat gives way to the points. No API key and no map account: the map is MapLibre on free basemaps.',
    meta: { title: 'How to add a heat map in React, Vue, Svelte or Angular | uispace', description: 'Put an interactive heat map on a page with MapLibre and no API key, from a live data feed. Working code for React, Vue, Svelte, Solid, Angular and Web Components.' },
    flow: [['package', 'A feed', 'GeoJSON from any API'], ['props', 'points', 'id, label, lng, lat, value'], ['map', 'Heat map', 'heat far out, points close in']],
    flowNote: 'The map takes a plain list of points. Whatever your data looks like, the work is one <code>map()</code> into that shape.',
    data: 'Each point needs a place, a name and a <code>value</code>, which says how much heat it gives. The US Geological Survey publishes a feed of recent earthquakes that anyone can read, so this example has real data. GeoJSON puts longitude first: <code>coordinates[0]</code> is <code>lng</code>.',
    use: 'Load the points after the component mounts and pass them in. The map is there at once and the heat appears when the data does; if the feed is down, say so.',
    further: [
      ['Change the colours', 'The five steps of heat are CSS variables, <code>--us-map-heat-1</code> to <code>--us-map-heat-5</code>. Set them on the map or anywhere above it.'],
      ['Spread the heat wider', '<code>radius</code> is how many pixels each point warms. Raise it for a few points, lower it for thousands.'],
      ['Show it as a globe', 'Pass <code>globe</code>. The same points are drawn on a sphere you can turn.'],
      ['Use your own map style', 'For heavy production traffic, pass a style URL from MapTiler, Stadia or your own server as <code>mapStyle</code>.'],
    ],
    faq: [
      ['Do I need a Google Maps or Mapbox key for a heat map?', 'No. The map is drawn by MapLibre, which is open source, on CARTO’s free basemaps with OpenStreetMap data. For heavy traffic, point it at a map style of your own.'],
      ['What data does a heat map need?', 'A list of points with a longitude, a latitude and a value. The value weights the heat, so a magnitude 6 earthquake glows more than a magnitude 3.'],
      ['Is this the same as a heatmap chart?', 'No. This one shows density on a map. A calendar heatmap shades a grid of days, like a contribution graph, and is a separate component.'],
    ],
    next: [['Heat map', '/c/heatmap-map/', 'map', 'Props, events and the camera'], ['Calendar heatmap', '/c/heatmap-chart/', 'calendar', 'Days instead of places'], ['Cluster map', '/c/cluster-map/', 'layers', 'Count nearby points instead of blending them']],
  },
  {
    slug: 'store-locator', name: 'Build a store locator', icon: 'compass', component: 'store-locator', packages: 'maplibre-gl@5', file: 'find-us', shared: 'stores.ts',
    title: 'How to build a store locator',
    lede: 'A list and a map that follow each other, a search over both, opening hours, and the nearest shop first when the visitor allows it. No Google Maps key.',
    meta: { title: 'How to build a store locator in React, Vue, Svelte or Angular | uispace', description: 'Build a store locator with a searchable list, a map, opening hours and nearest-first sorting, without a Google Maps key. Working code for React, Vue, Svelte, Solid, Angular and Web Components.' },
    flow: [['package', 'Your stores', 'address, place and hours'], ['compass', 'nearest()', 'sorted by distance'], ['map', 'Store locator', 'list, search and map']],
    flowNote: 'The list shows the stores in the order you pass them. Sorting by distance is a function over your data, not a setting of the component.',
    data: 'Each store has a name, an address, its coordinates and its hours as numbers, so 7.5 is half past seven. <code>nearest</code> works out the distance to each one along the earth’s surface and puts it in the address line.',
    use: 'Pass the stores in. Ask for the visitor’s location only when they press the button: a page that asks as it opens is mostly refused. When they say no, tell them what works instead.',
    further: [
      ['Search by postcode', 'The search matches names, addresses and tags. For a postcode, turn it into coordinates on your server with a geocoding service, then call <code>nearest</code> with the result.'],
      ['Open a store from a link', 'Pass its id as <code>selected</code>, for example from the address bar, and keep the address in step from the <code>select</code> event.'],
      ['Many stores', 'With hundreds, send only the ones near the visitor from your server, or use a <a href="/c/cluster-map/">Cluster map</a>.'],
    ],
    faq: [
      ['Can I build a store locator without a Google Maps API key?', 'Yes. This one uses MapLibre on CARTO’s free basemaps with OpenStreetMap data, so there is no key and no billing account. For heavy traffic, use a map style of your own.'],
      ['How do I sort stores by distance?', 'Ask the browser for the visitor’s position, work out the distance to each store with the haversine formula, and sort. The code on this page does it in about ten lines.'],
      ['Does it show whether a store is open?', 'Yes. Each store’s hours are compared with the visitor’s clock, and the list says open or closed in words.'],
    ],
    next: [['Store locator', '/c/store-locator/', 'map', 'Props and events'], ['Tile map', '/c/tile-map/', 'map', 'Only the map, with your markers'], ['Add a heat map', '/guides/heat-map/', 'map', 'Where points crowd together']],
  },
]
for (const g of GUIDES) PAGE_FAQ[`guide-${g.slug}`] = g.faq

export const guideMeta = (slug?: string) => (slug ? GUIDES.find((g) => g.slug === slug)?.meta : { title: 'Guides: build it step by step | uispace', description: 'Short guides that end in something working: a kanban board, a heat map, a store locator. Code for React, Vue, Svelte, Solid, Angular and Web Components.' })

const code = data.code as Record<string, Record<string, string>>
const shared = data.shared as Record<string, string>
const fileName = (f: string, base: string) => (f === 'angular' || f === 'web' ? `${base}.ts` : `${base.replace(/(^|-)(\w)/g, (_, _d, c) => c.toUpperCase())}.${f === 'vue' ? 'vue' : f === 'svelte' ? 'svelte' : 'tsx'}`)
const live = (slug: string) => `<div class="gh-live"><div data-preview="guide--${slug}"><span class="card-loading" aria-hidden="true"></span></div></div>`

export function guidePage(slug: string) {
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) return undefined
  const css = g.slug === 'kanban-board' ? `${shared['guides.css'].split('\n\n')[0]}` : g.slug === 'store-locator' ? shared['guides.css'].split('\n\n')[2] : ''
  return `<div class="page doc dp gh">
    ${head(g.title, g.lede)}
    ${live(g.slug)}
    <figure class="doc-figure gh-flow"><ol>${g.flow.map(([i, t, s]) => `<li>${icon(i)}<b>${t}</b><small>${s}</small></li>`).join('')}</ol><figcaption>${g.flowNote}</figcaption></figure>
    ${h2('install', '1. Add the component', 'install')}
    ${perFw((f) => CLI_FWS.includes(f)
      ? `${p(`Add it with the CLI. The file lands in <code>components/uispace/</code>, with its packages and the theme.${f === 'svelte' ? '' : ' First time? <a href="/installation/#cli">Name the registry</a> in <code>components.json</code> once.'}`)}${snippet(cliCommand(f, 'npx', g.component), 'Terminal', true)}`
      : `${p(`Install the packages, import the theme once, then copy the component’s file from <a href="/c/${g.component}/">its page</a> into <code>components/uispace/</code>.`)}${snippet(`npm install @uispace/core @uispace/theme @ui-sdk/core animejs${f === 'web' ? ' @uispace/web' : ''}${g.packages ? ` @uispace/maps ${g.packages}` : ''}`, 'Terminal', true)}`)}
    ${h2('braces', '2. Shape the data', 'data')}
    ${p(g.data)}
    ${snippet(shared[g.shared], g.shared)}
    ${h2('code', `3. Put it on the page`, 'use')}
    ${p(g.use)}
    ${FWS.map((f) => snippet(code[f][g.slug], fileName(f, g.file)).replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')}
    ${css ? `${p('A few lines of layout. Everything else is the theme’s.')}${snippet(css, 'styles.css')}` : ''}
    ${h2('sparkles', 'Take it further', 'further')}
    <div class="dp-ideas">${g.further.map(([t, d]) => `<div class="dp-idea"><b>${t}</b><p>${d}</p></div>`).join('')}</div>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(g.faq)}
    ${next(g.next)}
  </div>`
}

export function guides() {
  return `<div class="page doc dp gh">
    ${head('Guides', `Short ones that end in something working. Each runs live at the top of its page, with the same code printed below it for ${FWS.map((f) => esc(NAME[f])).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`)}
    <div class="gh-list">${GUIDES.map((g) => `<a href="/guides/${g.slug}/"><span class="gh-shot" inert>${(['light', 'dark'] as const).map((s) => `<img class="shot-${s}" src="/shots/${g.component === 'store-locator' ? '640/' : ''}${g.component}-${s}.webp" alt="" loading="lazy" decoding="async">`).join('')}</span><b>${esc(g.title)}</b><small>${esc(g.meta.description.split('. ')[0])}.</small></a>`).join('')}</div>
    ${next([['Getting started', '/getting-started/', 'steps', 'One component, from install to update'], ['Forms', '/forms/', 'form', 'Live forms with your form library']])}
  </div>`
}
