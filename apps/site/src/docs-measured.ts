// Compatibility and Package sizes: the two pages written from measurements (data/compat.json from
// `pnpm test:install`, data/bundle.json from `pnpm check:shake`).
import { icon, fwMark, type IconName } from './icons'
import { esc, FW, head, longDate, mark, next, snippet } from './docs-kit'
import compatData from '../data/compat.json'
import bundleData from '../data/bundle.json'

// ---------------------------------------------------------------- Compatibility

// Written by `pnpm test:install` (scripts/test-install.mjs): one report per package manager.
type CompatProject = { id: string; framework: string; state: 'new' | 'existing'; stack: string; via: string; ok: boolean; versions: Record<string, string>; workarounds?: string[]; render?: { mounted: number; of: number; blocks: number } }
type CompatReport = { checked: string; uispace: string; packages: string; registry: string; packageManager: string; items: string[]; projects: CompatProject[] }
const PMS = ['npm', 'pnpm', 'yarn', 'bun'] as const

export function compatibility() {
  const reports = compatData as unknown as Partial<Record<(typeof PMS)[number], CompatReport>>
  const pms = PMS.filter((m) => reports[m])
  const lead = reports.npm ?? reports[pms[0]]
  if (!lead) return `<div class="page doc dp">${head('Compatibility', 'No install check has been recorded yet: run <code>pnpm test:install</code>.')}</div>`
  const fw = (id: string) => FW.find(([x]) => x === id) ?? [id, id, 'currentColor']
  const name = (p: CompatProject) => `${fw(p.framework)[1]}${p.stack && p.framework !== 'web' ? ` + ${p.stack}` : p.framework === 'web' ? ` (${p.stack})` : ''}`
  const via = (p: CompatProject) => (p.via === 'by hand' || p.via === 'hand' ? 'by hand, from the registry JSON' : `the ${p.via} CLI`)
  const cell = (r: CompatReport | undefined, id: string) => {
    const p = r?.projects.find((x) => x.id === id)
    if (!p) return `<span class="cm-cell" data-state="none">Not run</span>`
    return `<span class="cm-cell" data-state="${p.ok ? 'pass' : 'fail'}">${icon(p.ok ? 'check' : 'close')}${p.ok ? 'Pass' : 'Fail'}</span>`
  }
  const list = (xs: readonly string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`)
  // One sentence for each version and day, so an older run is never passed off as this one.
  const checks = [...new Set(pms.map((m) => `${reports[m]!.uispace} ${reports[m]!.checked}`))].map((key) => {
    const own = pms.filter((m) => `${reports[m]!.uispace} ${reports[m]!.checked}` === key)
    const all = own.flatMap((m) => reports[m]!.projects), { uispace, checked, projects } = reports[own[0]]!
    return `uispace ${esc(uispace)}, checked ${longDate(checked)}: <b>${all.filter((p) => p.ok).length} of ${all.length}</b> runs pass, ${projects.length} projects with ${list(own)}.`
  })
  const steps: [IconName, string, string][] = [
    ['terminal', 'Create', 'A fresh app, or an existing one that already has shadcn components'],
    ['registry', 'Add the registry', 'The @uispace namespace in components.json'],
    ['install', `Add ${lead.items.length} items`, 'Components, a map, a data table and a whole template'],
    ['braces', 'Type-check and build', 'Strict TypeScript and the framework’s production build'],
    ['eye', 'Render in Chrome', 'Every item mounts, the theme loads, no console errors'],
  ]
  const workarounds = lead.projects.filter((p) => p.workarounds?.length)
  return `<div class="page doc dp">
    ${head('Compatibility', `Every release is installed into ${lead.projects.length} real projects, new and existing, through each framework’s shadcn CLI or by hand, then built and rendered in a browser. This page is that run’s report.`)}
    <figure class="doc-figure cm-run" aria-label="What each project goes through">
      <ol class="cm-steps">${steps.map(([i, t, d]) => `<li><span class="cm-step-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
      <figcaption>${checks.join(' ')}</figcaption>
    </figure>
    <h2 class="doc-h2">${icon('check')}Results</h2>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Results by project and package manager"><table class="cm-table">
      <thead><tr><th scope="col">Project</th>${pms.map((m) => `<th scope="col">${m}</th>`).join('')}</tr></thead>
      <tbody>${lead.projects.map((p) => `<tr data-for-fw="${p.framework}"><th scope="row"><span class="cm-project"><span class="fw-logo" data-lit style="--fw:${fw(p.framework)[2]}">${fwMark(p.framework)}</span><span><b>${esc(name(p))}<span class="fw-yours">Your framework</span></b><small>${p.state === 'existing' ? 'Existing project' : 'New project'}, ${esc(via(p))}</small></span></span></th>${pms.map((m) => `<td>${cell(reports[m], p.id)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <p class="dp-p">The items: ${lead.items.map((i) => `<a href="/c/${i}/"><code>${i}</code></a>`).join(', ')}. Together they cover a plain component, a chart, a map that loads MapLibre, a data table, a gesture deck and a template that brings its own blocks.</p>
    <h2 class="doc-h2">${icon('layers')}Versions tested</h2>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Versions in each project"><table class="cm-table cm-versions">
      <thead><tr><th scope="col">Project</th><th scope="col">Versions</th></tr></thead>
      <tbody>${lead.projects.map((p) => `<tr data-for-fw="${p.framework}"><th scope="row">${esc(name(p))}<span class="fw-yours">Your framework</span></th><td><span class="cm-chips">${Object.entries(p.versions).map(([k, v]) => `<span class="cm-chip">${esc(k)} <b>${esc(v)}</b></span>`).join('')}</span></td></tr>`).join('')}</tbody>
    </table></div>
    ${workarounds.length ? `<h2 class="doc-h2">${icon('utils')}Known workarounds</h2>
    <p class="dp-p">Where a framework’s own tools disagree with each other, the check does what you would and notes it here. The fixes are on <a href="/installation/#troubleshooting">Installation, Troubleshooting</a>.</p>
    <ul class="notes">${workarounds.flatMap((p) => p.workarounds!.map((w) => `<li><b>${esc(name(p))}:</b> ${mark(w)}</li>`)).join('')}</ul>` : ''}
    <h2 class="doc-h2">${icon('terminal')}Run it yourself</h2>
    <p class="dp-p">The check lives in the repository as <code>scripts/test-install.mjs</code>. It writes the data this page is drawn from.</p>
    ${snippet('pnpm test:install                 # the published packages and registry\npnpm test:install --local         # this checkout, packed and served locally\npnpm test:install --pm pnpm       # with pnpm, yarn or bun instead of npm\npnpm test:install --only svelte-kit', 'Terminal', true)}
    ${next([['Installation', '/installation/', 'install', 'Add uispace to your project'], ['CLI', '/cli/', 'terminal', 'What the shadcn CLIs install']])}
  </div>`
}

// ---------------------------------------------------------------- Package sizes

// From `pnpm check:shake` (scripts/check-shake.mjs): npm pack for each package, esbuild for what an
// app ships.
type SizePkg = { name: string; version: string; packed: number; unpacked: number; files: number; parts: { code: number; docs: number; skill: number; other: number }; dependencies: string[]; peers: string[]; optional: string[] }
type SizeCost = { label: string; note: string; bytes: number; gzip: number }

export function packageSizes() {
  const b = bundleData as unknown as { bundler: string; packages?: SizePkg[]; whole?: SizeCost[]; theme: { bytes: number; gzip: number }; js: { label: string; pkg: string; gzip: number; whole: boolean }[] }
  const pkgs = b.packages ?? [], costs = b.whole ?? []
  const kB = (n: number) => (n >= 1024 * 100 ? Math.round(n / 1024) : Math.round((n / 1024) * 10) / 10).toLocaleString('en')
  const cost = (label: string) => costs.find((c) => c.label === label)
  const dock = cost('Dock in React'), deck = cost('Swipe deck in React'), both = cost('Dock and swipe deck together'), anime = cost('anime.js, as uispace uses it'), maps = cost('MapLibre GL')
  const docs = pkgs.find((p) => p.name === '@uispace/core')?.parts.docs ?? 0

  // 1. What each download is made of. Hovering (or focusing) a row opens what its parts are.
  const PARTS: [keyof SizePkg['parts'], string, string][] = [
    ['code', 'Code and types', 'dist/: the JavaScript and its type declarations'],
    ['docs', 'Docs for agents', 'docs/: components.md and llms.txt, read by coding agents, never bundled'],
    ['skill', 'Agent skill', 'skills/: the uispace skill for coding agents'],
    ['other', 'Other', 'README, licence and package.json'],
  ]
  const pct = (n: number, of: number) => (of ? Math.max(n / of < 0.01 && n ? 1 : 0, Math.round((n / of) * 100)) : 0)
  const maxU = Math.max(...pkgs.map((p) => p.unpacked))
  // The framework package of the framework picked in the header gets the selected tint (site.css).
  const forFw = (name: string) => { const f = name.replace('@uispace/', ''); return ['react', 'vue', 'svelte', 'solid', 'angular', 'web'].includes(f) ? ` data-for-fw="${f}"` : '' }
  const install = pkgs.map((p, i) => {
    const seg = (k: keyof SizePkg['parts']) => (p.parts[k] ? `<span class="sz-seg" data-part="${k}" style="width:${((p.parts[k] / maxU) * 100).toFixed(2)}%"></span>` : '')
    const rows = PARTS.filter(([k]) => p.parts[k]).map(([k, label, what]) => `<li data-row="${k}"><i data-part="${k}"></i><span><b>${label}</b><small>${esc(what)}</small></span><span class="sz-tip-num">${kB(p.parts[k])} kB<small>${pct(p.parts[k], p.unpacked)}%</small></span></li>`).join('')
    const tip = `<span class="sz-tip" role="tooltip" id="sz-tip-${i}"><b class="sz-tip-head"><code>${esc(p.name)}</code> ${esc(p.version)}</b>${p.description ? `<small class="sz-tip-desc">${esc(p.description)}</small>` : ''}<ul>${rows}</ul><small class="sz-tip-foot">${kB(p.packed)} kB to download, ${kB(p.unpacked)} kB on disk, ${p.files} files</small></span>`
    return `<li tabindex="0" aria-describedby="sz-tip-${i}"${forFw(p.name)}><span class="sz-name"><code>${esc(p.name)}</code><span class="fw-yours">Your framework</span></span><span class="sz-bar"><span class="sz-track">${PARTS.map(([k]) => seg(k)).join('')}</span>${tip}</span><span class="sz-num">${kB(p.unpacked)} kB</span></li>`
  }).join('')

  // 2. What a few imports add to an app, gzipped, on a square-root scale so small ones stay visible.
  const ships = costs.filter((c) => c.label !== 'Dock and swipe deck together')
  const maxG = Math.sqrt(Math.max(...ships.map((c) => c.gzip)))
  const shipBars = ships.map((c, i) => `<li tabindex="0" aria-describedby="sz-ship-${i}"><span class="sz-name">${esc(c.label)}<small>${esc(c.note)}</small></span><span class="sz-bar"><span class="sz-track"><span class="sz-seg" data-part="${c.label.startsWith('MapLibre') ? 'heavy' : 'code'}" style="width:${((Math.sqrt(c.gzip) / maxG) * 100).toFixed(2)}%"></span></span><span class="sz-tip" role="tooltip" id="sz-ship-${i}"><b class="sz-tip-head">${esc(c.label)}</b><ul><li><i data-part="${c.label.startsWith('MapLibre') ? 'heavy' : 'code'}"></i><span><b>Gzipped</b><small>What travels over the network</small></span><span class="sz-tip-num">${kB(c.gzip)} kB</span></li><li><i data-part="other"></i><span><b>Minified</b><small>What the browser parses</small></span><span class="sz-tip-num">${kB(c.bytes)} kB</span></li></ul><small class="sz-tip-foot">${c.label.startsWith('MapLibre') ? 'Only the tile maps load it, and only when one is on the page.' : 'Measured with esbuild, the framework itself left out.'}</small></span></span><span class="sz-num">${kB(c.gzip)} kB</span></li>`).join('')

  // 3. Two components share their engines.
  const shared = dock && deck && both ? `<figure class="doc-figure sz-shared" aria-label="Two components share their engines">
      <div class="sz-compare">
        <div><p class="sz-cap">Counted one by one</p><div class="sz-stack"><span style="flex:${dock.gzip}" data-part="code">Dock ${kB(dock.gzip)}</span><span style="flex:${deck.gzip}" data-part="docs">Swipe deck ${kB(deck.gzip)}</span></div><p class="sz-total">${kB(dock.gzip + deck.gzip)} kB</p></div>
        <div><p class="sz-cap">In one app</p><div class="sz-stack" style="width:${((both.gzip / (dock.gzip + deck.gzip)) * 100).toFixed(1)}%"><span style="flex:${both.gzip}" data-part="code">Both ${kB(both.gzip)}</span></div><p class="sz-total">${kB(both.gzip)} kB</p></div>
      </div>
      <figcaption>The dock and the swipe deck each look like 15 to 19 kB on their own, because each count includes anime.js and UI SDK. Together they add ${kB(both.gzip)} kB, not ${kB(dock.gzip + deck.gzip)}: the engines are paid for once.</figcaption>
    </figure>` : ''

  const rows = pkgs.map((p) => `<tr${forFw(p.name)}><th scope="row"><code>${esc(p.name)}</code><span class="fw-yours">Your framework</span><small>${esc(p.version)}</small></th><td>${kB(p.packed)} kB</td><td>${kB(p.unpacked)} kB</td><td>${kB(p.parts.code)} kB</td><td>${p.peers.length ? p.peers.map((x) => `<code>${esc(x)}</code>`).join(' ') : '<span class="muted">none</span>'}${p.optional.length ? `<br><small>optional: ${p.optional.map((x) => `<code>${esc(x)}</code>`).join(' ')}</small>` : ''}</td></tr>`).join('')

  return `<div class="page doc dp">
    ${head('Package sizes', 'How big the uispace packages are to install, and how little of that reaches your users. Two different numbers, and the second is the one that matters.')}
    <div class="sz-kpis">
      <div><b>${dock ? kB(dock.gzip) : '–'} kB</b><span>a springy component in your app, gzipped, engines included</span></div>
      <div><b>${b.js[0] ? kB(b.js[0].gzip) : '–'} kB</b><span>one controller on its own, gzipped</span></div>
      <div><b>${kB(b.theme.gzip)} kB</b><span>the whole theme stylesheet, gzipped, cached once</span></div>
    </div>
    <h2 class="doc-h2">${icon('package')}What you download</h2>
    <p class="dp-p">Each package ships its built code and its types. <code>@uispace/core</code> also carries the docs written for coding agents: <code>docs/components.md</code> (every component's API in one file, about ${(docs / 1048576).toFixed(1)} MB) and <code>llms.txt</code>, plus the agent skill. They ship once, in core, because every other package depends on it; the framework packages are their code, a few tens of kilobytes, and a note pointing to core's docs. None of the docs are imported, so none of them are bundled.</p>
    <figure class="doc-figure sz-chart" aria-label="What each package's files are, unpacked">
      <ul class="sz-bars">${install}</ul>
      <p class="sz-legend">${[['code', 'Code and types'], ['docs', 'Docs for agents'], ['skill', 'Agent skill'], ['other', 'Other']].map(([k, l]) => `<span class="sz-key"><i data-part="${k}"></i>${l}</span>`).join('')}</p>
      <figcaption>Unpacked size of each package on npm, by what its files are. Hover or focus a package for its parts.</figcaption>
    </figure>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Package sizes"><table class="cm-table sz-table">
      <thead><tr><th scope="col">Package</th><th scope="col">Download</th><th scope="col">On disk</th><th scope="col">Of it, code</th><th scope="col">Needs</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <h2 class="doc-h2">${icon('eye')}What your users download</h2>
    <p class="dp-p">An app ships only what it imports. Every package is ES modules, marked free of side effects, so a bundler drops every component you don't use; a component is its generated file plus its controller in <code>@uispace/core</code>. These are measured the way your bundler sees them (${esc(b.bundler)}, then gzipped), with the framework itself left out because your app has it already.</p>
    <figure class="doc-figure sz-chart" aria-label="What each import adds to an app, gzipped">
      <ul class="sz-bars sz-ship">${shipBars}</ul>
      <figcaption>Gzipped, on a square-root scale so the small ones stay visible. Hover or focus one for its minified size.</figcaption>
    </figure>
    <h2 class="doc-h2">${icon('layers')}Engines are shared</h2>
    <p class="dp-p">Most of a springy component's weight is anime.js and the UI SDK gesture helpers, not the component. Each component imports only the parts of anime.js it animates with (all of them together, as uispace uses it, come to ${anime ? kB(anime.gzip) : '20'} kB gzipped). Your first animated component brings them; every one after adds only its own code.</p>
    ${shared}
    <h2 class="doc-h2">${icon('map')}The heavy parts are opt-in</h2>
    <ul class="notes">
      <li><b>Tile maps:</b> the tile, route, cluster, GeoJSON and heatmap maps use MapLibre GL, about ${maps ? kB(maps.gzip) : '280'} kB gzipped. It is an optional peer, installed only when you add one of those maps, and loaded only by them. The drawn maps (choropleth, flow, globe, dot) don't use it.</li>
      <li><b>WebGL scenes</b> live in <code>@uispace/scenes</code>, a separate package, and each is a few kilobytes of shader on raw WebGL.</li>
      <li><b>The theme</b> is one stylesheet for every component, ${kB(b.theme.gzip)} kB gzipped. Bundlers can't tree-shake CSS, so it is loaded once and cached; see <a href="/philosophy/">Philosophy</a> for its parts.</li>
    </ul>
    <h2 class="doc-h2">${icon('ruler')}How these are measured</h2>
    <p class="dp-p">Every number on this page comes from <code>pnpm check:shake</code> in the repository, run on each release: <code>npm pack --dry-run</code> for each package, and esbuild bundles of real imports for what an app ships. The same script fails the build if importing one thing starts dragging in another.</p>
    ${next([['Philosophy', '/philosophy/', 'docs', 'Why it is built this way'], ['Installation', '/installation/', 'install', 'Add uispace to your project']])}
  </div>`
}
