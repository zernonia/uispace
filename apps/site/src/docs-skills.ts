// The Port and CSS skills' pages. What they show is real: the numbers and the reasons are what the
// skills' own scripts printed (node scripts/skills.mjs), and the examples run (skill-demos.ts).
import { icon, fwMark, type IconName } from './icons'
import { esc, FW, snippet, head, next, faqList, mark } from './docs-kit'
import { seg } from './render'
import { PAGE_FAQ } from './seo'
import data from '../data/skills.json'

const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const logo = (id: string) => { const c = FW.find(([x]) => x === id)!; return `<span class="fw-logo" data-lit style="--fw:${c[2]}">${fwMark(id)}</span>` }
const install = (slug: string, ask: string) => `
    ${h2('install', 'Install it', 'install')}
    <div class="dp-install">
      <div class="ai-card"><b>${icon('terminal')}Any agent, with the skills CLI</b>${snippet(`npx skills add zernonia/uispace --skill ${slug}`, 'terminal', true)}</div>
      <div class="ai-card"><b>${icon('plug')}Claude Code, as a plugin</b>${snippet('/plugin marketplace add zernonia/uispace\n/plugin install uispace@uispace', 'Claude Code', true)}</div>
      <div class="ai-card"><b>${icon('bot')}Claude apps</b><p>Download it and upload it as a skill in Claude's settings.</p><a data-slot="button" href="/skill/${slug}.skill" download>${icon('install')}Download ${slug}.skill</a></div>
    </div>
    <p class="dp-p">Then ask:</p>
    ${snippet(ask, 'your agent', true)}`
const pipe = (label: string, steps: [IconName, string, string][]) => `<figure class="doc-figure dp-skill" aria-label="${label}">
      <ol class="dp-pipe">${steps.map(([i, t, d], n) => `<li><span class="dp-pipe-n">${n + 1}</span><span class="dp-pipe-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    </figure>`

// ---------------------------------------------------------------- Port

/** What builds and is still wrong, by the framework it happens in. */
const TRAPS: [string, string, string][] = [
  ['react', 'Out of React', '`onChange` fires at every letter. Elsewhere that event is `input`, and `change` waits until you leave the field.'],
  ['vue', 'Into Vue', 'A boolean prop left out is `false`, not undefined. A default of true is lost unless you say it again.'],
  ['svelte', 'Into Svelte', 'A `const` made from a prop keeps its first value. It needs `$derived`.'],
  ['solid', 'Into Solid', 'Taking the props apart stops their updates. In Solid 2, `merge` lets an undefined prop win over its default.'],
  ['angular', 'Into Angular', 'An input handed `undefined` loses its default. A `transform` puts it back.'],
  ['web', 'Into Web Components', 'Attributes are text, and drawing the parts again loses the focus and a press under way.'],
]

export function port() {
  const { checks, passed, failed } = data.port as { checks: string[]; passed: Record<string, { passed: number }>; failed: Record<string, string[]> }
  const n = checks.length
  const cell = (ok: boolean) => `<td><span class="sk-mark" data-ok="${ok}">${icon(ok ? 'check' : 'close')}<span data-slot="sr-only">${ok ? 'Passed' : 'Failed'}</span></span></td>`
  return `<div class="page doc dp sk">
    ${head('Port skill', 'Your agent moves a component from one framework to another, then proves it behaves the same: one set of real mouse and keyboard checks, run on the original and on the port. Free, for any component.')}
    <figure class="doc-figure sk-figure" data-port data-try="first">
      <div class="pol-bar">${seg('Version', 'port-try', [['first', 'First try'], ['after', 'After the checks']], 'first')}</div>
      <ul class="sk-six">${FW.map(([id, name]) => {
        const first = passed[`${id}-first`]?.passed ?? passed[id].passed
        return `<li data-fw-cell="${id}"${first < n ? ' data-fault' : ''}><b>${logo(id)}${name}</b><span class="sk-count" data-when="first" data-ok="${first === n}">${first} of ${n}</span><span class="sk-count" data-when="after" data-ok="true">${passed[id].passed} of ${n}</span><div class="sk-live" data-live></div></li>`
      }).join('')}</ul>
      <figcaption><span data-when="first">A number stepper, moved from React to the other five. All of them built without an error. Here each is handed an option that is undefined, and in two the buttons are gone.</span><span data-when="after">The same six after the checks were run and the faults mended. They work: hold a button, or use the arrow keys.</span></figcaption>
    </figure>
    ${install('uispace-port', 'Move src/components/Stepper.tsx from React to Svelte, and prove it behaves the same')}
    ${h2('steps', 'What happens', 'what-happens')}
    ${pipe('The skill\'s five steps', [['search', 'Read', 'Writes down what the original does, down to its keys and defaults.'], ['ruler', 'Check', 'Turns that into checks, and runs them on the original first.'], ['layers', 'Split', 'Puts sums, timers and keys in a plain file. Only the shell is new.'], ['code', 'Write', 'In the way that framework’s people do.'], ['check', 'Prove', 'Runs the same checks on both, and compares a picture.']])}
    ${h2('check', `The ${n} checks of this example`, 'checks')}
    <p class="dp-p">They know nothing about a framework: a press, a key, and what is on the screen then. The skill comes with this list, as a pattern for your own component.</p>
    <div class="dp-table-wrap"><table class="dp-table sk-checks"><thead><tr><th>Check</th><th>First Solid</th><th>First Angular</th><th>All six now</th></tr></thead><tbody>${checks.map((c) => `<tr><td>${esc(c)}</td>${cell(!failed['solid-first'].includes(c))}${cell(!failed['angular-first'].includes(c))}${cell(FW.every(([id]) => !failed[id].includes(c)))}</tr>`).join('')}</tbody></table></div>
    ${h2('info', 'What builds, and is still wrong', 'traps')}
    <ul class="pol-checks sk-traps">${TRAPS.map(([id, t, d]) => `<li>${logo(id)}<b>${t}</b><span>${mark(d)}</span></li>`).join('')}</ul>
    <p class="dp-p">Read it before you run it: <a href="/skill/uispace-port/SKILL.md">SKILL.md</a>, the <a href="/skill/uispace-port/references/checks-example.mjs">example checks</a>, <a href="/skill/uispace-port/references/page.md">the page they run on</a>, and the <a href="/skill/uispace-port/scripts/run.mjs">script</a>.</p>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(PAGE_FAQ['port-skill'])}
    ${next([['CSS skill', '/css-skill/', 'layers', 'Find out why a style doesn’t apply'], ['Components', '/browse/', 'browse', 'Already in all six frameworks'], ['Philosophy', '/philosophy/', 'docs', 'One behaviour, six thin shells']])}
  </div>`
}

// ---------------------------------------------------------------- CSS

type Said = { rule: string; by?: string; file: string; layer?: string }
type Row = { asked: Said; won?: boolean; by?: Said; because?: string }
export type Page = 'broken' | 'important' | 'fixed'
const why = data.css.why as unknown as Record<Page, Record<string, Row[]>>
const PARTS: [string, string][] = [['#buy', 'Add to basket'], ['#save', 'Save'], ['a', 'Link'], ['h1', 'Title'], ['main > p', 'Text'], ['main', 'Card']]
const PAGES: [Page, string, string][] = [
  ['broken', 'The fault', 'An old <code>reset.css</code> is in no layer, so it beats every Tailwind class on the page. The green button has lost its colour, and with white words it can’t be seen.'],
  ['important', '!important', '<code>!important</code> on four classes brings one button back. Everything else the reset flattened is still flat.'],
  ['fixed', 'Fixed', 'The reset goes in a layer: <code>@import "reset.css" layer(base)</code>. One line, and every class works again.'],
]
/** What the browser said about one part of the card, as the skill's script tells it. */
const report = (rows: Row[]) => {
  const lost = rows.filter((r) => !r.won).length
  return `<p class="sk-sum">${lost ? `<b>${lost} of ${rows.length}</b> classes lose` : `All <b>${rows.length}</b> classes work`}</p><ul class="sk-rules">${rows.map((r) => `<li data-won="${!!r.won}">${icon(r.won ? 'check' : 'close')}<code>${esc(r.asked.by!)}</code>${r.won ? '<span>wins</span>' : `<span>loses to <code>${esc(r.by!.by ?? 'the style attribute')} { ${esc(r.by!.rule)} }</code> <small>${esc(r.by!.file)}</small></span>`}</li>`).join('')}</ul>`
}
const REASONS: [string, string][] = [
  ['The winner is in no layer', 'Put the outsider in one: a reset in `@layer base`, a library with `@import "lib.css" layer(lib)`.'],
  ['It is more specific', 'Shorten the winner with `:where()`. Don’t answer with a longer selector.'],
  ['Same weight, and it comes later', 'Change the order of the imports.'],
  ['The winner has `!important`', 'Find what it was fighting, fix that, and take it out.'],
  ['No stylesheet has a rule for the class', 'It was built from pieces, or Tailwind doesn’t read that folder. Write it whole, or add `@source`.'],
  ['It only counts with `@media` …', 'Not at this width, or not in this mode. Ask again with `--width` or `--dark`.'],
  ['`--brand` has no value here', 'Set it on `:root`, or draw the popup inside the element that sets it.'],
  ['It does nothing here', '`z-index` without a position, a width on inline text: change that instead.'],
]

export function css() {
  const changed = /Styles changed on (\d+) elements/.exec(data.css.after)?.[1]
  return `<div class="page doc dp sk">
    ${head('CSS skill', 'Why doesn’t this style apply? Your agent asks the browser which rule won and why, fixes the cause without <code>!important</code>, and proves that nothing else on the page changed. Free, for any framework and any styling.')}
    <figure class="doc-figure sk-figure" data-why data-page="broken" data-part="0">
      <div class="pol-bar">
        ${seg('Version', 'why-page', PAGES.map(([id, t]) => [id, t] as [string, string]), 'broken')}
      </div>
      <div class="sk-ask">
        <iframe title="The card" src="/css-skill/broken.html" loading="lazy"></iframe>
        <div class="sk-say">
          <div class="sk-parts">${seg('Part of the card', 'why-part', PARTS.map(([, t], i) => [String(i), t] as [string, string]), '0')}</div>
          ${PAGES.map(([id]) => PARTS.map(([part], i) => `<div data-said="${id}-${i}"${id === 'broken' && !i ? '' : ' hidden'}>${report(why[id][part])}</div>`).join('')).join('')}
        </div>
      </div>
      <figcaption>${PAGES.map(([id, , t]) => `<span data-page-note="${id}"${id === 'broken' ? '' : ' hidden'}>${t}</span>`).join('')}</figcaption>
    </figure>
    <p class="dp-p pol-note">Press any part of the card. The answers are what the skill’s script printed for it.</p>
    ${install('uispace-css', 'Why is the padding on .card button ignored at http://localhost:3000/shop?')}
    ${h2('steps', 'What happens', 'what-happens')}
    ${pipe('The skill\'s four steps', [['search', 'Ask', 'Opens the page and reads who won, who lost and why.'], ['target', 'Trace', 'Finds the cause, and what else it broke.'], ['code', 'Fix', 'Where the cause is, without !important.'], ['check', 'Prove', 'Compares every element before and after, light, dark and phone.']])}
    ${h2('info', 'From the reason to the cure', 'reasons')}
    <div class="dp-table-wrap"><table class="dp-table sk-reasons"><thead><tr><th>The browser says</th><th>So</th></tr></thead><tbody>${REASONS.map(([a, b]) => `<tr><td>${mark(a)}</td><td>${mark(b)}</td></tr>`).join('')}</tbody></table></div>
    ${h2('check', 'The proof', 'proof')}
    <p class="dp-p">Before the change it keeps the computed style of every element. After it, it lists what is different. For the card above, ${changed} elements changed, and all ${changed} were meant to:</p>
    ${snippet(data.css.after.split('\n').slice(0, 14).join('\n') + '\n  …', 'same.mjs check before', false, true)}
    <p class="dp-p">Read it before you run it: <a href="/skill/uispace-css/SKILL.md">SKILL.md</a>, and its scripts <a href="/skill/uispace-css/scripts/why.mjs">why.mjs</a> and <a href="/skill/uispace-css/scripts/same.mjs">same.mjs</a>.</p>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(PAGE_FAQ['css-skill'])}
    ${next([['CSS frameworks', '/css-frameworks/', 'palette', 'uispace beside Tailwind, UnoCSS and the rest'], ['Styling', '/styling/', 'layers', 'Where a class of yours wins'], ['Port skill', '/port-skill/', 'puzzle', 'Move a component to another framework']])}
  </div>`
}
