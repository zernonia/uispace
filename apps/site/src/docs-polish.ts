// The Polish skill's page: three screens before and after it, both live, with a handle between
// them (polish-demo.ts). The screens are public/polish/<screen>/{before,after}.html; the counts and
// findings are what the skill's own script printed for them (node scripts/polish.mjs).
import { icon, type IconName } from './icons'
import { esc, snippet, head, next, faqList } from './docs-kit'
import { seg } from './render'
import { PAGE_FAQ } from './seo'
import measured from '../data/polish.json'

type Level = 'high' | 'medium' | 'low'
type Screen = keyof typeof measured
const data = measured as unknown as Record<Screen, { before: Record<Level, number>; after: Record<Level, number>; found: [Level, string, string][] }>

/** What the agent reported, in the words of the person who reads it: [what feels off, what it did, measured?]. */
const SCREENS: { id: Screen; name: string; ic: IconName; tryIt: [IconName, string][]; report: [string, string, boolean][] }[] = [
  {
    id: 'team', name: 'Team settings', ic: 'a11y',
    tryIt: [['keyboard', 'Press Tab a few times'], ['pointer', 'Change someone’s role'], ['close', 'Remove a person']],
    report: [
      ['You can’t see where you are with the keyboard, and the two switches can’t be reached at all', 'One focus ring in the app’s green. The switches became real switches.', true],
      ['Emails and hints are too pale to read', 'One darker muted green, used everywhere.', true],
      ['Rows jump by a pixel when you point at them', 'The new border on hover became a background tint.', true],
      ['The role menu ignores Escape and a click outside, and two can be open at once', 'It closes, one at a time, and gives the focus back.', true],
      ['Removing someone is instant and final', 'The row fades out and you can undo it.', false],
      ['An invite can be sent to nobody', 'The field says what is missing, next to it.', false],
    ],
  },
  {
    id: 'orders', name: 'Orders', ic: 'chart',
    tryIt: [['search', 'Search for “zz”'], ['pointer', 'Switch between the filters'], ['menu', 'Open a row’s menu']],
    report: [
      ['Status, table headings and the inactive filters are too pale', 'Darker words on the same tints: nothing reads below 4.5:1.', true],
      ['“Loading…” is one line, then the table pushes the page down', 'Placeholder rows of the same height hold the space.', false],
      ['A search with no result shows an empty box', 'It says what was searched, and offers all orders again.', false],
      ['Cards lift under the pointer but do nothing when pressed', 'They stay still. Rows and filters answer instead.', false],
      ['The filter’s line jumps from one tab to the next', 'A tinted marker slides to the one you chose.', false],
      ['A dot pulses for ever', 'It rests. It still says “live” by its colour and its label.', true],
    ],
  },
  {
    id: 'checkout', name: 'Checkout', ic: 'lock',
    tryIt: [['form', 'Press Pay with nothing filled in'], ['a11y', 'Pick another pass'], ['pricing', 'Open “Have a code?”']],
    report: [
      ['Fields have no labels: the hint goes away as you type', 'Labels above, examples inside, and the browser can fill them.', true],
      ['A wrong card number says “Invalid”', '“A card number has 16 digits. This has 12.” It goes away once it is right.', false],
      ['On a phone the page scrolls sideways', 'The summary moves under the form.', true],
      ['Choosing a pass makes it a pixel bigger', 'A tint and the same thin border.', false],
      ['Pay can be pressed twice', 'It says Paying…, then Paid, and ignores a second press.', false],
      ['The passes can’t be chosen from the keyboard', 'They are radio buttons now: the arrow keys work.', true],
    ],
  },
]

const LEVELS: Level[] = ['high', 'medium', 'low']
const total = (c: Record<Level, number>) => c.high + c.medium + c.low
const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`

export function polish() {
  const all = SCREENS.reduce((n, s) => n + total(data[s.id].before), 0)
  const checks: [IconName, string, string][] = [
    ['keyboard', 'Keyboard and focus', 'Every control can be reached, shows it, and menus give the focus back.'],
    ['eye', 'Contrast', 'Every pair of text and background, in light and in dark.'],
    ['wind', 'Motion', 'What snaps, drags or never rests, and what ignores reduced motion.'],
    ['anatomy', 'Stability', 'Jumps while loading, and hovers that push their neighbours.'],
    ['pointer', 'States', 'Hover, pressed, busy, empty, failed and done.'],
    ['ruler', 'Consistency', 'How many radii, borders, shadows, sizes and speeds there really are.'],
    ['phone', 'Phone', 'Sideways scroll, small targets, fields that make iPhones zoom.'],
    ['a11y', 'Names', 'Fields without labels, buttons without names, pictures without words.'],
  ]
  const excerpt = data.team.found.slice(0, 7).map(([l, what, where]) => `<li><b data-level="${l}">${l}</b><span>${esc(what)}<code>${esc(where.replace(/ ".*"$/, ''))}</code></span></li>`).join('')
  return `<div class="page doc dp pol">
    ${head('Polish skill', 'Your agent opens your app, measures what feels unfinished, tells you, and fixes what you pick. Your colours, layout and words stay. Free, for any framework and any styling.')}
    <figure class="doc-figure pol-figure" data-pol data-screen="team" style="--x: 50%">
      <div class="pol-bar">
        ${seg('Screen', 'pol-screen', SCREENS.map((s) => [s.id, s.name] as [string, string]), 'team')}
        ${seg('Show', 'pol-show', [['before', 'Before'], ['both', 'Both'], ['after', 'After']], 'both')}
      </div>
      <div class="pol-sides" aria-hidden="true"><span>Before</span><span>After</span></div>
      <div class="pol-stage">
        <iframe data-pol-after title="Team settings, after" src="/polish/team/after.html" loading="lazy"></iframe>
        <iframe data-pol-before title="Team settings, before" src="/polish/team/before.html" loading="lazy"></iframe>
        <div class="pol-handle" role="slider" tabindex="0" aria-label="How much of the before screen shows" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i>${icon('prev')}${icon('next')}</i></div>
      </div>
      ${SCREENS.map((s) => `<div class="pol-try" data-pol-for="${s.id}"${s.id === 'team' ? '' : ' hidden'}><b>Both sides work. Try:</b>${s.tryIt.map(([i, t]) => `<span>${icon(i)}${t}</span>`).join('')}</div>`).join('')}
    </figure>
    ${SCREENS.map((s) => {
      const d = data[s.id]
      return `<section class="pol-report" data-pol-for="${s.id}"${s.id === 'team' ? '' : ' hidden'} aria-label="${s.name}: what was found">
        <div class="pol-score"><p><b>${total(d.before)}</b> found before</p><div class="pol-meter" role="img" aria-label="${LEVELS.map((l) => `${d.before[l]} ${l}`).join(', ')}">${LEVELS.map((l) => `<i data-level="${l}" style="flex: ${d.before[l]}">${d.before[l]} ${l}</i>`).join('')}</div><p><b>${total(d.after)}</b> after</p></div>
        <div class="dp-table-wrap"><table class="dp-table pol-table"><thead><tr><th>What felt off</th><th>What changed</th><th>Found by</th></tr></thead><tbody>${s.report.map(([a, b, m]) => `<tr><td>${a}</td><td>${b}</td><td><span class="pol-by">${icon(m ? 'ruler' : 'eye')}${m ? 'Measuring' : 'Looking'}</span></td></tr>`).join('')}</tbody></table></div>
      </section>`
    }).join('')}
    <p class="dp-p pol-note">We wrote the three before screens, with the habits we see most in generated interfaces. The ${all} findings, and the zero after, are what the skill’s script reports for them.</p>
    ${h2('install', 'Install it', 'install')}
    <div class="dp-install">
      <div class="ai-card"><b>${icon('terminal')}Any agent, with the skills CLI</b>${snippet('npx skills add zernonia/uispace --skill uispace-polish', 'terminal', true)}</div>
      <div class="ai-card"><b>${icon('plug')}Claude Code, as a plugin</b>${snippet('/plugin marketplace add zernonia/uispace\n/plugin install uispace@uispace', 'Claude Code', true)}</div>
      <div class="ai-card"><b>${icon('bot')}Claude apps</b><p>Download it and upload it as a skill in Claude's settings.</p><a data-slot="button" href="/skill/uispace-polish.skill" download>${icon('install')}Download uispace-polish.skill</a></div>
    </div>
    <p class="dp-p">Then start your app and ask:</p>
    ${snippet('Polish http://localhost:3000/settings', 'your agent', true)}
    ${h2('steps', 'What happens', 'what-happens')}
    <figure class="doc-figure dp-skill" aria-label="The skill's five steps">
      <ol class="dp-pipe">${([['search', 'Look', 'Reads your project: framework, styling, tokens.'], ['ruler', 'Measure', 'Opens the page in Chrome and tests it.'], ['steps', 'Report', 'Ten rows at most, the worst first. You choose.'], ['wrench', 'Fix', 'In your tokens and your way of styling.'], ['check', 'Prove', 'Measures again and shows both.']] as [IconName, string, string][]).map(([i, t, d], n) => `<li><span class="dp-pipe-n">${n + 1}</span><span class="dp-pipe-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    </figure>
    ${h2('eye', 'What it checks', 'what-it-checks')}
    <ul class="pol-checks">${checks.map(([i, t, d]) => `<li>${icon(i)}<b>${t}</b><span>${d}</span></li>`).join('')}</ul>
    <figure class="doc-figure pol-out"><ol aria-label="The start of the real report for the Team screen">${excerpt}</ol><figcaption>The start of what the script printed for Team settings. It hovers, focuses, and opens what says it opens. It never submits a form or presses anything else.</figcaption></figure>
    <p class="dp-p">Read it before you run it: <a href="/skill/uispace-polish/SKILL.md">SKILL.md</a>, its notes on <a href="/skill/uispace-polish/references/motion.md">motion</a>, <a href="/skill/uispace-polish/references/states.md">states</a>, <a href="/skill/uispace-polish/references/consistency.md">consistency</a> and <a href="/skill/uispace-polish/references/access.md">access</a>, and the <a href="/skill/uispace-polish/scripts/measure.mjs">script</a>.</p>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(PAGE_FAQ.polish)}
    ${next([['Agent skill', '/skill/', 'browse', 'Teach your agent to add uispace components'], ['CSS skill', '/css-skill/', 'layers', 'Find out why a style doesn’t apply'], ['Port skill', '/port-skill/', 'puzzle', 'Move a component to another framework']])}
  </div>`
}
