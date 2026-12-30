// What search engines and answer engines read in a page's head, written at build time
// (vite.config.ts): the address and share picture (Open Graph, X), a Markdown twin where the page
// has one, and JSON-LD that says what the page is: the site and its source on the home page, a
// breadcrumb everywhere else, an article per component and docs page, its FAQ as question and
// answer pairs, and a list of its components on a browse page.
import { fwSegment, kindOf, type Doc, type Entry } from './catalog'
import { FRAMEWORK_NAMES, type Route } from './render'

export interface SeoPage {
  /** The share picture's file name in /og (scripts/og.mjs draws one per page). */
  id: string
  path: string
  title: string
  description: string
  /** The page's own name, without the site's. */
  label: string
  /** What kind of page it is, for the share picture's chip. */
  kind: string
  /** A component page's slug. */
  slug?: string
  /** The line on the share picture, when it isn't the description (the framework marks are already drawn there). */
  picture?: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
/** Markdown to plain text, for an answer a machine reads. */
const plain = (s: string) => s.replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

/** The page as the share picture and the head need it; nothing for pages that stay out of search. */
export function seoPage(catalog: Entry[], route: Route, path: string, m: { title: string; description: string }): SeoPage | null {
  const label = m.title.replace(/ \| uispace$/, '')
  const base = { path, title: m.title, description: m.description }
  if (route.page === 'preview' || route.page === 'missing') return null
  if (route.page === 'detail') {
    const e = catalog.find((c) => c.slug === route.slug)
    return e ? { ...base, id: e.slug, label: route.fw ? `${FRAMEWORK_NAMES[route.fw]} ${e.title}` : e.title, kind: kindOf(e.kind).label, slug: e.slug, picture: e.description.length < 110 && e.kind !== 'template' ? `${e.description} ${e.pro ? 'For' : 'Free and MIT, for'} React, Vue, Svelte, Solid, Angular and Web Components.` : e.description } : null
  }
  if (route.page === 'browse') return route.kind ? { ...base, id: `browse-${route.kind}`, label: kindOf(route.kind).label, kind: `${catalog.filter((c) => c.kind === route.kind).length} to copy` } : { ...base, id: 'home', label: 'Animated UI for every framework', kind: 'Open source, MIT' }
  if (route.page === 'for') return { ...base, id: `for-${route.fw}`, label: label.replace(/:.*$/, ''), kind: 'Free, MIT' }
  if (route.page === 'compare') return { ...base, id: route.slug ? `compare-${route.slug}` : 'compare', label: label.replace(/:.*$/, ''), kind: 'Compare' }
  if (route.page === 'util') return { ...base, id: `util-${route.slug}`, label: label.replace(/ ·.*$/, ''), kind: 'Utility' }
  if (route.page === 'guide') return { ...base, id: `guide-${route.slug}`, label: label.replace(/ in React.*$/, ''), kind: 'Guide' }
  return { ...base, id: `page-${route.page}`, label, kind: 'Docs' }
}

const AUTHOR = { '@type': 'Person', name: 'zernonia', url: 'https://github.com/zernonia' }

export function seoHead(opts: { site: string; repo: string; page: SeoPage; route: Route; catalog: Entry[]; doc?: Doc; image: string | null; modified?: string; markdown?: boolean }): string {
  const { site, repo, page, route, catalog, doc, image, modified } = opts
  const url = `${site}${page.path}`
  const id = (hash: string) => `${site}/#${hash}`
  const img = image ? `${site}${image}` : null
  const tags = [
    `<meta property="og:url" content="${url}">`,
    '<meta property="og:site_name" content="uispace">',
    `<meta name="twitter:title" content="${esc(page.title)}">`,
    `<meta name="twitter:description" content="${esc(page.description)}">`,
    ...(img ? [`<meta property="og:image" content="${img}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', `<meta property="og:image:alt" content="${esc(`${page.label}: ${page.description}`)}">`, `<meta name="twitter:image" content="${img}">`, `<meta name="twitter:image:alt" content="${esc(`${page.label}: ${page.description}`)}">`] : []),
    ...(opts.markdown ? [`<link rel="alternate" type="text/markdown" href="${url}index.md" title="${esc(page.label)} as Markdown">`] : []),
    `<link rel="alternate" type="text/plain" href="${site}/llms.txt" title="uispace for language models (llms.txt)">`,
  ]

  const website = { '@type': 'WebSite', '@id': id('site'), url: `${site}/`, name: 'uispace', description: 'Components, blocks, charts and page templates for React, Vue, Svelte, Solid, Angular and Web Components.', inLanguage: 'en' }
  const graph: Record<string, unknown>[] = []
  const crumbs: [string, string][] = [['uispace', '/']]
  const article = (extra: Record<string, unknown> = {}) => ({
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: page.label,
    description: page.description,
    url,
    inLanguage: 'en',
    isPartOf: { '@id': id('site') },
    author: AUTHOR,
    publisher: AUTHOR,
    ...(img ? { image: img } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...extra,
  })

  if (route.page === 'browse' && !route.kind) {
    graph.push(website, {
      '@type': 'SoftwareSourceCode',
      '@id': id('source'),
      name: 'uispace',
      description: page.description,
      url: `${site}/`,
      codeRepository: repo,
      license: 'https://opensource.org/licenses/MIT',
      programmingLanguage: ['TypeScript', 'CSS'],
      runtimePlatform: ['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Web Components'],
      author: AUTHOR,
    })
  } else if (route.page === 'browse' && route.kind) {
    const kind = route.kind
    crumbs.push([kindOf(kind).label, page.path])
    const items = catalog.filter((c) => c.kind === kind)
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#page`,
      name: page.label,
      description: page.description,
      url,
      isPartOf: { '@id': id('site') },
      mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: `${site}/c/${c.slug}/` })) },
    })
  } else if (route.page === 'detail') {
    const e = catalog.find((c) => c.slug === route.slug)!
    if (route.fw) crumbs.push([FRAMEWORK_NAMES[route.fw], `/${fwSegment(route.fw)}/`], [e.title, page.path])
    else crumbs.push([kindOf(e.kind).label, `/browse/${e.kind}/`], [e.title, page.path])
    graph.push(article({ about: { '@type': 'SoftwareSourceCode', name: 'uispace', codeRepository: repo, license: 'https://opensource.org/licenses/MIT' }, articleSection: kindOf(e.kind).label, ...(e.added ? { datePublished: e.added } : {}), keywords: [e.title, kindOf(e.kind).label, ...(route.fw ? [FRAMEWORK_NAMES[route.fw]] : ['React', 'Vue', 'Svelte', 'Solid', 'Angular', 'Web Components'])].join(', ') }))
    if (doc?.faq?.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: doc.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) })
  } else {
    if (route.page === 'guide') crumbs.push(['Guides', '/guides/'])
    if (route.page === 'util') crumbs.push(['Utilities', '/utilities/'])
    if (route.page === 'compare' && route.slug) crumbs.push(['Compare', '/compare/'])
    crumbs.push([page.label, page.path])
    graph.push(article())
    const faq = PAGE_FAQ[route.page === 'for' ? `for-${route.fw}` : route.page === 'compare' && route.slug ? `compare-${route.slug}` : route.page === 'guide' ? `guide-${route.slug}` : route.page]
    if (faq) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) })
  }
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#crumbs`, itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site}${p}` })) })

  // `<` can't end the script early, whatever a description holds.
  tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n')
}

/** Questions a docs page answers on the page itself (its FAQ section prints these same pairs). */
export const PAGE_FAQ: Record<string, [string, string][]> = {
  polish: [
    ['Does it only work with uispace?', 'No. It works on any framework and any styling, and keeps the look you have. It suggests a uispace component only when a control would have to be rebuilt anyway, and asks first.'],
    ['Will it change my design?', 'It doesn’t redesign. Colours, layout, type and words stay, apart from what a finding needs, such as a grey that is too pale to read. You see the list and choose before anything is changed.'],
    ['What does it need?', 'Your app running on your computer, Chrome, and Playwright or Puppeteer in the project. If neither is there, it asks before adding `playwright-core`. Without a browser it reviews the code instead, and says that nothing was measured.'],
    ['Is it safe to run on my app?', 'The script hovers, focuses, and opens menus and dialogs that say they are one. It never submits a form or presses other buttons. It writes its report and pictures to a `.polish` folder and sends nothing anywhere.'],
    ['Which agents can use it?', 'Any agent that reads the Agent Skills format and can run a command, such as Claude Code, Cursor and Codex.'],
  ],
  'port-skill': [
    ['Which frameworks can it move a component between?', 'React, Vue, Svelte, Solid, Angular and Web Components, in any direction. It reads the version in your `package.json` first, since Solid 1 and 2, or Svelte 4 and 5, are written differently.'],
    ['How does it prove that the port is right?', 'It turns what the original does into checks with a real mouse and keyboard, runs them on the original, then runs the same ones on the port and compares a picture of both. You see how many pass on each side.'],
    ['Can it turn a screenshot into a component?', 'No. It starts from the source of a component that works, because there is nothing to check a picture against.'],
    ['What does it need?', 'Both versions running in a page, Chrome, and Playwright or Puppeteer in the project. If neither is there, it asks before adding `playwright-core`.'],
    ['Do I need it for uispace components?', 'No. Every uispace component already comes in all six frameworks. It is for the ones you wrote, or found elsewhere.'],
  ],
  'css-skill': [
    ['Why are my Tailwind classes not working?', 'Most often because another stylesheet is in no cascade layer. Tailwind 4 keeps its classes in `@layer utilities`, and a rule outside layers beats every rule inside one, however simple it is. Put the other stylesheet in a layer too.'],
    ['Does it only work with Tailwind?', 'No. It reads what the browser matched, so it works with plain CSS, CSS Modules, Sass, UnoCSS, Bootstrap, MUI and the rest.'],
    ['Does it change my page?', 'The scripts only read. Your agent makes the fix in your code, and the second script then lists every element whose style is different.'],
    ['What does it need?', 'Your app running on your computer, Chrome, and Playwright or Puppeteer in the project. If neither is there, it asks before adding `playwright-core`.'],
    ['What can’t it see?', 'Styles inside a shadow root or an iframe, and a fault that only Safari or Firefox has.'],
  ],
  sound: [
    ['How do I add sound to uispace components?', 'Install `@uispace/sound` and call `createSound()` once in the browser. Your components don’t change: it reads the attributes they already set and plays a cue for each action.'],
    ['Does it work in React, Vue, Svelte, Solid and Angular?', 'Yes, and with Web Components. It listens to the page, not to a framework, so the same call gives the same sounds in all six.'],
    ['Are there audio files to load?', 'No. Every sound is made in the browser with the Web Audio API as it plays. The whole package, with its three packs, is under 4 kB gzipped.'],
    ['Will it make sounds for the rest of my app?', 'No. Only uispace components are heard. Plain HTML controls and other libraries’ components stay silent, and `data-sound="off"` silences anything else.'],
    ['Should sound be on by default?', 'No. Start with `muted: true` and let people turn it on with a switch, as this site does.'],
  ],
  styling: [
    ['Do uispace components need cn() or tailwind-merge?', 'No. A uispace component’s look lives in the theme stylesheet, in cascade layers, not in class strings inside the component. A class you pass is added to its root and wins over the theme, so there is nothing to merge.'],
    ['How do I pass a class to a uispace component?', 'Give it className in React and class in Vue, Svelte, Solid, Angular and Web Components. It lands on the component’s root element, like on any element.'],
    ['How do I style one part of a component?', 'Select it by its name: data-slot, or data-part for a part that is a UI SDK primitive. Each component page lists its parts in Anatomy and its states in Data attributes.'],
  ],
  'getting-started': [
    ['How do I install a uispace component?', 'In React, Vue and Svelte, add uispace to components.json and run the shadcn CLI, for example npx shadcn@latest add @uispace/toggle-group. It copies the component file into components/uispace/, installs @uispace/core and adds the theme to your CSS. In Solid, Angular and Web Components, install the packages and copy the file from the component page.'],
    ['How do I change what a uispace component does without forking it?', 'Use its props and events first. To change one action, wrap the controller your component file creates: replace the method, call the original when you want the default, and every press by mouse or keyboard goes through your code.'],
    ['Will I still get fixes after I change a component?', 'Yes. Behaviour lives in @uispace/core and updates with the package; your CSS and a controller wrapper sit outside it. Markup changes arrive when you add the component again with --overwrite and review the diff.'],
  ],
  'css-frameworks': [
    ['Can I use uispace in a project that already has Nuxt UI or shadcn/ui?', 'Yes. The theme styles only uispace components, so the other library keeps its look. Set uispace’s variables on `[data-us]` to give it your app’s colours.'],
    ['Can I use uispace with MUI, Ant Design, Mantine, Chakra UI, Vuetify, PrimeVue or Angular Material?', 'Yes, with nothing to set up. The theme changes nothing in the other library and puts itself back over its page-wide reset. The table on this page lists the 29 libraries it is checked with.'],
    ['Does uispace work with Tailwind CSS?', 'Yes. Declare the layer order once before the imports, @layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities, and Tailwind utilities in a component’s className win over the theme while Preflight stays under it.'],
    ['Does uispace work with UnoCSS, Panda CSS or StyleX?', 'Yes. UnoCSS and StyleX need nothing set up, Panda CSS one @layer line. Each setup is checked in a fresh project.'],
    ['Does uispace work with Bootstrap?', 'Yes, with nothing to set up. Bootstrap’s reset is in no cascade layer, and the theme puts itself back over it on uispace’s own parts. A class of yours still wins.'],
  ],
  animation: [
    ['How do I change a uispace component’s animation?', 'Its transitions and entry animations are CSS in the theme. Change the spring tokens on :root to retune every component, or set transition or animation on one part, selected by its name.'],
    ['Can I turn off a component’s entry animation?', 'Yes: set animation: none on the part that animates in. A rule of yours beats the theme’s, which sits in a cascade layer.'],
    ['Can I make the JavaScript springs slower or less bouncy?', 'Yes. Every spring in @uispace/core reads --us-motion-scale (how many times as long it takes) and --us-motion-bounce (0 to 0.95) from CSS when it starts. Set them on :root, or on one component.'],
    ['Does uispace respect reduced motion?', 'Yes. Under prefers-reduced-motion the spring durations become 0 ms, every spring in core lands on its target at once whatever the variables say, and loops stop.'],
  ],
  introduction: [
    ['What is uispace?', 'uispace is an open-source library of components, blocks, charts, maps and page templates that look and move the same in React, Vue, Svelte, Solid, Angular and Web Components. Each one is written once, as a spec and a framework-free controller, and the file for every framework is generated from it.'],
    ['Is uispace free?', 'Yes. The components on this site are free and MIT licensed, for personal and commercial projects.'],
    ['Which frameworks does uispace support?', 'Six: React, Vue, Svelte, Solid, Angular and Web Components. A component behaves the same in all of them, because its behaviour lives in one controller in `@uispace/core` and the framework file only renders it.'],
    ['How do I install a uispace component?', 'uispace is a shadcn registry. Add the `@uispace` registry to `components.json`, then run `npx shadcn@latest add @uispace/<slug>` (or the shadcn CLI of your framework). The component is copied into your project as a file you own. You can also copy the file by hand from its page.'],
    ['Do I need Tailwind CSS?', 'No. The look comes from one stylesheet, `@uispace/theme`, built on CSS variables, `data-slot` selectors and cascade layers. It works alongside Tailwind v4 when you use it: name the layer order once and Tailwind utilities win over the theme.'],
    ['What is uispace built on?', 'The primitives (dialog, tabs, select and the like) come from UI SDK, which handles focus, keyboard and ARIA. Every animation runs through anime.js, on three springs set in the theme. uispace adds the theme, the motion, and the UI components, blocks, charts and templates on top.'],
    ['How is uispace different from shadcn/ui?', 'It uses the same idea, and the same CLI and registry format: you copy a component into your project and own it. The difference is reach and motion. shadcn/ui’s own components are written for React; a uispace component is generated for six frameworks from one spec, and its behaviour stays in a shared package so fixes still reach you. Motion (springs, gestures, layout animation) is built in.'],
    ['Can AI coding agents use uispace?', 'Yes. Every component page has a Markdown twin at `/c/<slug>/index.md`, the site has an `llms.txt`, there is an MCP server and an agent skill, and the npm packages ship their docs. An app built with uispace can also be read and operated by an agent through `@uispace/core/agent`, with WebMCP support.'],
  ],
}
