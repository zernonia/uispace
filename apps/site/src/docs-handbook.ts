// The Handbook pages of the Docs: Styling, Animation, Composition, Customization, TypeScript,
// Dates and times, and Server rendering. Like the other docs, every page leads with a picture of
// what it explains, drawn in HTML and SVG so it pre-renders and follows the theme; code that
// differs by framework is one snippet per framework, switched by the sidebar's framework picker.
import { icon, fwMark, type IconName } from './icons'
import { snippet, head, next, faqList, FW } from './docs-pages'
import { PAGE_FAQ } from './seo'
import springs from '../data/springs.json'
import cssChecks from '../data/css-frameworks.json'
import besideChecks from '../data/beside.json'

type Fw = 'react' | 'vue' | 'svelte' | 'solid' | 'angular' | 'web'
const FWS: Fw[] = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const FW_NAME: Record<Fw, string> = { react: 'React', vue: 'Vue', svelte: 'Svelte', solid: 'Solid', angular: 'Angular', web: 'Web Components' }

const fwSnippet = (code: Partial<Record<Fw, string>>, file: Partial<Record<Fw, string>>) =>
  FWS.filter((f) => code[f]).map((f) => snippet(code[f]!, file[f] ?? '').replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')
const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const table = (cols: string[], rows: string[][]) =>
  `<div class="dp-table-wrap"><table class="dp-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const page = (cls: string, body: string) => `<div class="page doc dp hb ${cls}">${body}</div>`
const callout = (i: IconName, title: string, body: string) => `<div class="ph-note">${icon(i)}<div><b>${title}</b><p>${body}</p></div></div>`

// ================================================================ Styling

export function styling() {
  // A toggle group drawn as it renders, with its parts and state called out.
  const figure = `<figure class="doc-figure hb-anatomy" aria-label="The parts and state of a toggle group">
    <div class="hb-anat-stage">
      <span class="hb-tag t1"><code>[data-slot="toggle-group"]</code></span>
      <div class="hb-tg" aria-hidden="true">
        <span class="hb-tg-pill"></span>
        <span class="hb-tg-item on">Grid</span><span class="hb-tg-item">List</span><span class="hb-tg-item">Board</span>
      </div>
      <span class="hb-tag t2"><code>[data-slot="toggle-group-pill"]</code></span>
      <span class="hb-tag t3"><code>…-item[aria-pressed="true"]</code></span>
      <span class="hb-tag t4"><code>[data-slot="toggle-group-item"]</code></span>
    </div>
    <figcaption>Every part carries a <code>data-slot</code> name, and its state is an attribute on it. Those two are the whole styling surface: select them in your CSS and nothing in the component file has to change.</figcaption>
  </figure>`
  // Where a class lands: the theme's layers at the bottom, then Tailwind's, then your own CSS.
  const layers = `<figure class="doc-figure hb-layers" aria-label="The order in which styles win">
    <div class="hb-layer-stack">
      <div class="hb-layer you"><b>Your CSS, outside any layer</b><span>a class or attribute always wins</span></div>
      <div class="hb-layer tw"><b><code>utilities</code></b><span>Tailwind, if you use it</span></div>
      <div class="hb-layer"><b><code>uispace</code></b><span>the theme: every component’s look</span></div>
      <div class="hb-layer"><b><code>uispace.base</code></b><span>the primitives’ base styles</span></div>
      <div class="hb-layer"><b><code>uispace-helpers</code></b><span>resets and helpers</span></div>
    </div>
    <div class="hb-layer-why">
      <div><b>shadcn/ui</b><code>cn(&quot;px-4 py-2 …&quot;, className)</code><span>The look is Tailwind classes in the component, so a class you pass has to be merged over them (<code>tailwind-merge</code>).</span></div>
      <div><b>uispace</b><code>className</code><span>The look is in the theme’s layers, so a class you pass is simply added, and wins.</span></div>
    </div>
    <figcaption>Later layers win, and a class of yours outside any layer beats them all. That is why a uispace component needs no <code>cn()</code>.</figcaption>
  </figure>`
  const classUse: Partial<Record<Fw, string>> = {
    react: `<StatCard className="mt-6 max-w-sm" label="Revenue" value={48210} />`,
    vue: `<StatCard class="mt-6 max-w-sm" label="Revenue" :value="48210" />`,
    svelte: `<StatCard class="mt-6 max-w-sm" label="Revenue" value={48210} />`,
    solid: `<StatCard class="mt-6 max-w-sm" label="Revenue" value={48210} />`,
    angular: `<us-stat-card class="mt-6 max-w-sm" [label]="'Revenue'" [value]="48210" />`,
    web: `<us-stat-card class="mt-6 max-w-sm"></us-stat-card>
<!-- or: card.className = 'mt-6 max-w-sm' -->`,
  }
  const css = `/* Your stylesheet, loaded after the theme. Unlayered, so it wins. */
[data-slot="toggle-group"] {
  border-radius: 999px;
}
[data-slot="toggle-group-item"][aria-pressed="true"] {
  font-weight: 600;
}
/* One place only: scope it under a class of yours. */
.settings [data-slot="toggle-group-pill"] {
  background: var(--us-selected-bg);
}`
  const partCss = `/* The reaction bar's picker is a UI SDK popover: its uispace name is data-part. */
[data-part="reaction-bar-picker"] {
  border-radius: 16px;
}
[data-part="reaction-bar-more"][data-open] {
  background: var(--us-selected-bg);
}`
  const tailwind = `/* app.css: put the theme's layers between Tailwind's, so utilities still win. */
@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;
@import "tailwindcss";
@import "@uispace/theme";`
  const tailwindUse = `<!-- A class on the component lands on its root; reach the parts with variants -->
<Card className="max-w-md **:data-[slot=card-title]:text-lg **:data-[slot=card-footer]:justify-end">…</Card>`
  return page('hb-styling', `
    ${head('Styling', 'Style a uispace component the way you style any element: give it a class, select its parts by name, or edit the file. Your CSS always wins, so there is no <code>cn()</code> and nothing to merge.')}
    ${layers}
    ${h2('code', 'Give it a class', 'class')}
    ${p('Every component takes a class, <code>className</code> in React and <code>class</code> everywhere else, and puts it on its root element. The root has no classes of its own, so yours is not merged with anything: it is just there, and because the theme sits in cascade layers, it wins over the theme. Margins, widths, grid placement and Tailwind utilities all work the way they do on a <code>div</code>.')}
    ${fwSnippet(classUse, { react: 'Page.tsx', vue: 'Page.vue', svelte: '+page.svelte', solid: 'Page.tsx', angular: 'page.ts', web: 'index.html' })}
    ${p('In Angular and Web Components the element you write (<code>&lt;us-stat-card&gt;</code>) lays out as if it weren’t there (<code>display: contents</code>) and hands its class to the root, so the class styles the card itself, as in the other frameworks.')}
    ${h2('target', 'Target a part by its name', 'parts')}
    ${figure}
    ${p('Every element a component renders that you might want to style has a name: <code>data-slot</code>, the component’s name for its root (<code>toggle-group</code>) and <code>name-part</code> for the rest (<code>toggle-group-item</code>). The same names are used in all six frameworks, so one stylesheet styles React, Vue, Svelte, Solid, Angular and Web Components alike. Each component page lists its parts in <b>Anatomy</b>.')}
    ${snippet(css, 'app.css')}
    ${p('Parts that are a UI SDK primitive (a popover, radio group, tab list, tree or navigation menu inside a component) are named by <code>data-part</code> instead: there <code>data-slot</code> is UI SDK’s own name for the primitive’s part, the same in every component. Anatomy shows whichever the part has.')}
    ${snippet(partCss, 'app.css')}
    ${h2('flag', 'State lives in attributes', 'state')}
    ${p('When a part changes state the component sets an attribute rather than a class, using the ARIA attribute where one exists. The ones you will meet most:')}
    ${table(['Attribute', 'Means', 'Seen on'], [
      ['<code>aria-pressed</code>, <code>aria-selected</code>, <code>aria-current</code>', 'the chosen item', 'toggle groups, tabs, steps, navigation'],
      ['<code>data-open</code>, <code>data-closed</code>', 'shown or hidden', 'menus, popovers, collapsibles, sheets'],
      ['<code>data-starting-style</code>, <code>data-ending-style</code>', 'entering or leaving, for one frame', 'anything that animates in and out'],
      ['<code>data-active</code>, <code>data-visible</code>', 'the current one, or on screen', 'carousels, tables of contents, reveals'],
      ['<code>data-dragging</code>', 'under the pointer', 'decks, sheets, sliders, sortable lists'],
      ['<code>data-disabled</code>, <code>data-checked</code>', 'as named', 'controls'],
      ['<code>data-variant</code>', 'which look a prop picked', 'alert, badge, button and others'],
    ])}
    ${p('The exact attributes of every component are in the <b>Data attributes</b> table of its API reference.')}
    ${h2('vars', 'Tune it with variables', 'variables')}
    ${p('Many components read CSS variables you can set from outside instead of overriding rules: the alert\'s tone is <code>--alert-tone</code>, a chart\'s series colours are <code>--us-chart-1</code> to <code>--us-chart-6</code>, the theme\'s radius is <code>--ui-radius</code>. Each component page lists its own under <b>CSS variables</b>; the global ones are on <a href="/themes/">Themes and modes</a>.')}
    ${snippet(`[data-slot="alert"][data-variant="info"] {\n  --alert-tone: oklch(0.6 0.16 280);\n}`, 'app.css')}
    ${p('UnoCSS, Panda CSS, StyleX, vanilla-extract, CSS Modules and Bootstrap each take one line or none: <a href="/css-frameworks/">CSS frameworks</a> has the setup for each, checked in fresh projects.')}
    ${h2('wind', 'With Tailwind', 'tailwind')}
    ${p('Tailwind v4 also puts its styles in layers, and a later layer wins. Name the order once, before the imports, so Tailwind\'s utilities sit above uispace (the picture at the top):')}
    ${snippet(tailwind, 'app.css')}
    ${p('Then utilities in a component\'s class style its root, and Tailwind\'s data and descendant variants reach its parts:')}
    ${snippet(tailwindUse, 'Usage.tsx')}
    ${h2('file', 'Or edit the file', 'file')}
    ${p('The component file the CLI copies in is yours: put classes on any part, change the markup, add a variant. The behaviour stays in <code>@uispace/core</code>, so editing the file never costs you its fixes. <a href="/customization/">Customization</a> shows how.')}
    ${h2('faq', 'Questions', 'faq')}
    ${faqList(PAGE_FAQ.styling)}
    ${next([
      ['Animation', '/animation/', 'animated', 'What moves, and how to change it'],
      ['Themes and modes', '/themes/', 'palette', 'Colours, radius and springs for everything'],
      ['Customization', '/customization/', 'wrench', 'Add a variant, change the markup'],
      ['Dark mode', '/dark-mode/', 'scheme', 'Follow the system, or let people choose'],
    ])}
  `)
}
// ================================================================ Animation

/** The three theme springs, drawn from the stops the theme ships (apps/site/data/springs.json). */
const springChart = () => {
  const W = 260, H = 120, top = 18, base = 104
  const y = (v: number) => base - (base - top) * v
  const card = (s: { name: string; stops: number[]; ms: number }) => {
    const pts = s.stops.map((v, i) => `${((i / (s.stops.length - 1)) * W).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
    return `<div class="hb-spring">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The ${s.name} spring: ${s.ms} milliseconds"><line x1="0" x2="${W}" y1="${y(1)}" y2="${y(1)}" class="hb-target"/><line x1="0" x2="${W}" y1="${base}" y2="${base}" class="hb-base"/><polyline points="${pts}" class="hb-curve"/></svg>
      <b><code>--us-spring-${s.name}</code></b><small>${s.ms} ms · ${s.name === 'snappy' ? 'presses, toggles, small moves' : s.name === 'bouncy' ? 'things that arrive: pills, badges, toasts' : 'large surfaces: sheets, panels, pages'}</small>
    </div>`
  }
  return `<figure class="doc-figure hb-springs" aria-label="The theme's three springs">
    <div class="hb-spring-row">${(springs as { name: string; stops: number[]; ms: number }[]).map(card).join('')}</div>
    <figcaption>The dashed line is where the value is going. Snappy barely overshoots, bouncy lands with a little bounce, gentle takes its time. Under <code>prefers-reduced-motion</code> all three take 0 ms.</figcaption>
  </figure>`
}

export function animation() {
  const tokensUse = `/* Inside no-preference, so reduced motion still takes every duration to 0 */
@media (prefers-reduced-motion: no-preference) {
  :root {
    /* Every press, toggle and small move, a little quicker */
    --us-spring-snappy-duration: 320ms;
    /* Things that arrive (pills, badges, toasts) without the bounce */
    --us-spring-bouncy: var(--us-spring-snappy);
    --us-spring-bouncy-duration: var(--us-spring-snappy-duration);
  }
}`
  const scaleUse = `/* Every spring and transition a little slower, and less bouncy */
:root {
  --us-motion-scale: 1.25;
  --us-motion-bounce: 0.1;
}
/* The swipe deck alone: snappier throws */
.my-deck [data-slot="swipe-deck"] {
  --us-motion-scale: 0.8;
}`
  // Speed and bounce drawn: one spring at three settings of the two variables.
  const curve = (scale: number, bounce: number) => {
    const W = 220, H = 96, top = 14, base = 84
    const k = (2 * Math.PI / (0.42 * scale)) ** 2, z = 1 - bounce, w = Math.sqrt(k), wd = w * Math.sqrt(Math.max(1e-6, 1 - z * z))
    const pts: string[] = []
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * 1.2
      const v = z < 1 ? 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)) : 1 - Math.exp(-w * t) * (1 + w * t)
      pts.push(`${((i / 60) * W).toFixed(1)},${(base - (base - top) * v).toFixed(1)}`)
    }
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><line x1="0" x2="${W}" y1="${top}" y2="${top}" class="hb-target"/><line x1="0" x2="${W}" y1="${base}" y2="${base}" class="hb-base"/><polyline points="${pts.join(' ')}" class="hb-curve"/></svg>`
  }
  const springTuning = `<figure class="doc-figure hb-springs hb-tuning" aria-label="One spring at three settings of --us-motion-scale and --us-motion-bounce">
    <div class="hb-spring-row">
      <div class="hb-spring">${curve(1, 0.18)}<b><code>as designed</code></b><small>no variables set</small></div>
      <div class="hb-spring">${curve(2, 0.18)}<b><code>--us-motion-scale: 2</code></b><small>the same spring, taking twice as long</small></div>
      <div class="hb-spring">${curve(1, 0.6)}<b><code>--us-motion-bounce: 0.6</code></b><small>the same speed, overshooting more</small></div>
    </div>
    <figcaption>One spring of the kind core runs, over the same 1.2 seconds at each setting. The dashed line is where it is going.</figcaption>
  </figure>`
  const oneUse = `/* Toasts: a slower, plain slide in */
[data-slot="toast"] {
  transition-duration: 400ms;
  transition-timing-function: ease-out;
}
/* JSON viewer: rows appear at once instead of fading in */
[data-part="json-viewer-label"],
[data-part="json-viewer-close"] {
  animation: none;
}`
  const cssUse = `[data-slot="badge"] {
  transition: scale var(--us-spring-bouncy-duration) var(--us-spring-bouncy);
}
[data-slot="badge"]:hover {
  scale: 1.06;
}`
  const motion: Partial<Record<Fw, string>> = {
    react: `import { Motion, Presence } from '@uispace/react'

<Presence>
  {open && (
    <Motion key="panel"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
    >
      Saved
    </Motion>
  )}
</Presence>`,
    vue: `<script setup lang="ts">
import { Motion, Presence } from '@uispace/vue'
</script>

<template>
  <Presence>
    <Motion v-if="open" key="panel"
      :initial="{ opacity: 0, y: 8 }"
      :animate="{ opacity: 1, y: 0 }"
      :exit="{ opacity: 0, y: -8 }"
      :transition="{ type: 'spring', stiffness: 380, damping: 30 }"
    >Saved</Motion>
  </Presence>
</template>`,
    svelte: `<script lang="ts">
  import { motion, motionExit } from '@uispace/svelte'
</script>

{#if open}
  <div
    {@attach motion(() => ({
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { type: 'spring', stiffness: 380, damping: 30 },
    }))}
    out:motionExit
  >Saved</div>
{/if}`,
    solid: `import { Show } from 'solid-js'
import { Motion, Presence } from '@uispace/solid'

<Presence>
  <Show when={open()}>
    <Motion
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
    >Saved</Motion>
  </Show>
</Presence>`,
    angular: `import { MotionDirective } from '@uispace/angular'

@Component({
  imports: [MotionDirective],
  template: \`
    @if (open()) {
      <!-- exit runs through Angular's own (animate.leave) -->
      <div
        [uiMotion]="{ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -8 },
                      transition: { type: 'spring', stiffness: 380, damping: 30 } }"
      >Saved</div>
    }
  \`,
})`,
    web: `import { defineUiMotion } from '@uispace/web'
defineUiMotion() // registers <ui-motion>, which drives its one child

const m = document.createElement('ui-motion')
m.props = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { type: 'spring', stiffness: 380, damping: 30 },
}
m.innerHTML = '<div>Saved</div>'
document.body.append(m)
// later: await m.exit() animates out, then removes it`,
  }
  const spring: Partial<Record<Fw, string>> = {
    react: `import { useSpring } from '@uispace/react'

const width = useSpring(0, { response: 0.4, damping: 0.8 })
width.set(240) // springs there, keeping any speed it already had
// width.state.value: the number now`,
    vue: `import { useSpring } from '@uispace/vue'

const width = useSpring(0, { response: 0.4, damping: 0.8 })
width.set(240)
// width.state.value`,
  }
  return page('hb-animation', `
    ${head('Animation', 'Everything that moves in a uispace component answers to CSS: two variables set the speed and bounce of every spring, the theme\'s tokens set its transitions, and a rule on a part changes just that part.')}
    ${springChart()}
    ${h2('flow', 'What moves, and where to change it', 'where')}
    ${table(['What moves', 'For example', 'Change it with'], [
      ['Transitions in the theme', 'a menu opening, an accordion, a toast arriving', 'the spring tokens for every component; <code>transition</code> on a part for one'],
      ['Entry animations in the theme', 'rows fading in, emoji popping in, a badge landing', '<code>animation</code> on the part: other durations or delays, or <code>none</code>'],
      ['Springs in <code>@uispace/core</code> (anime.js)', 'a tab pill sliding, a card thrown off a deck, a sheet snapping, a toast swiped away, rows reordering', '<code>--us-motion-scale</code> and <code>--us-motion-bounce</code>, on <code>:root</code> or on one component'],
      ['Your own elements', 'anything you build next to the components', '<code>Motion</code>, <code>Presence</code> and <code>useSpring</code>, below; the two variables reach them too'],
    ])}
    ${p('The theme\'s rows are plain CSS in the <code>uispace</code> layer: a rule of yours beats them like any other style (<a href="/styling/#cascade">why</a>). The springs in core run in JavaScript, but they read their speed and bounce from CSS when they start, so the same stylesheet tunes them.')}
    ${springTuning}
    ${h2('timer', 'Speed and bounce for every spring', 'speed')}
    ${p('Two CSS variables, read by every spring in <code>@uispace/core</code> at the moment it starts, from the element that moves. Set them on <code>:root</code> for the whole page, or on a component, or on anything above it, for just that part of the page.')}
    ${table(['Variable', 'Takes', 'Does'], [
      ['<code>--us-motion-scale</code>', 'a number, <code>1</code> by default', 'how many times as long motion takes: <code>2</code> is half as fast, <code>0.5</code> twice as fast, <code>0</code> lands at once. On <code>:root</code> it also stretches the theme\'s three spring durations, so CSS and JavaScript motion keep pace.'],
      ['<code>--us-motion-bounce</code>', '<code>0</code> to <code>0.95</code>, unset by default', 'replaces each spring\'s own bounce: <code>0</code> never overshoots, higher overshoots more. Unset, every spring keeps the bounce it was designed with.'],
    ])}
    ${snippet(scaleUse, 'app.css')}
    ${p('Each spring keeps its own character under the scale: a throw stays quicker than a settle, only all of them take longer or shorter. Reduced motion still wins: whatever the variables say, every spring lands at once when someone asked for less motion.')}
    ${h2('palette', 'Retune every component at once', 'tokens')}
    ${p('The theme ships three springs as CSS <code>linear()</code> curves with a duration each, generated from real spring physics, and every transition in the theme uses one of them. Change a token on <code>:root</code> and every component that uses it follows; <a href="/themes/">Themes and modes</a> lists them.')}
    ${snippet(tokensUse, 'app.css')}
    ${h2('target', 'Change one component', 'one')}
    ${p('Select the part by its name (<a href="/styling/#parts">Styling</a>) and set its <code>transition</code> or <code>animation</code>. Each component page lists the parts in its <b>Anatomy</b>, and the states it animates between in <b>Data attributes</b>.')}
    ${snippet(oneUse, 'app.css')}
    ${h2('sparkles', 'Springs in your own CSS', 'css-springs')}
    ${p('Use the same tokens in your own transitions and your parts will move like the components do:')}
    ${snippet(cssUse, 'app.css')}
    ${h2('animated', 'Motion and Presence', 'motion')}
    ${p('For your own elements, <code>Motion</code> animates to whatever <code>animate</code> says whenever it changes, and <code>Presence</code> keeps a removed element on the page until its <code>exit</code> animation has finished. It is the same engine the components use, in each framework\'s idiom:')}
    ${fwSnippet(motion, { react: 'Saved.tsx', vue: 'Saved.vue', svelte: 'Saved.svelte', solid: 'Saved.tsx', angular: 'saved.ts', web: 'main.ts' })}
    ${table(['Prop', 'Does'], [
      ['<code>initial</code>', 'where it starts; <code>false</code> to start at <code>animate</code>'],
      ['<code>animate</code>', 'where it goes; values like <code>x</code>, <code>y</code>, <code>scale</code>, <code>rotate</code>, <code>opacity</code>, or a variant name'],
      ['<code>exit</code>', 'where it goes when removed inside <code>Presence</code>'],
      ['<code>variants</code>', 'named targets, so <code>animate="open"</code> works'],
      ['<code>transition</code>', '<code>{ type: \'spring\', stiffness, damping, mass }</code>, or a tween with <code>duration</code>, <code>ease</code>, <code>delay</code>'],
      ['<code>whileHover</code>, <code>whilePress</code>', 'targets while the pointer is over it, or pressing it'],
      ['<code>layoutSiblings</code>', 'siblings slide out of the way when it enters, and close the gap when it leaves'],
    ])}
    ${h2('hand', 'Springs that keep their speed', 'use-spring')}
    ${p('When a value follows a hand (a drag, a scroll, a slider) a tween that starts from zero speed feels wrong. <code>useSpring</code> is a number that springs to each new target and carries the velocity it already had, the way a thrown card in a deck does. It uses the same <code>response</code> and <code>damping</code> as UI SDK.')}
    ${fwSnippet(spring, { react: 'Panel.tsx', vue: 'Panel.vue' })}
    ${p('It is on the <a href="/utilities/">Utilities</a> page with the rest: <code>useInertia</code> for things that glide after a fling, <code>useParallax</code>, and <code>useReducedMotion</code>.')}
    ${h2('a11y', 'Reduced motion', 'reduced-motion')}
    ${p('When someone has asked their system for less motion, the three spring durations become 0 ms, <code>Motion</code> and every spring land on their target at once, loops stop and canvases draw one still frame. The interface still changes state; it just doesn\'t travel there. If you animate something yourself, check <code>useReducedMotion</code> or use the spring tokens, and you get the same behaviour for free.')}
    ${h2('faq', 'Questions', 'faq')}
    ${faqList(PAGE_FAQ.animation)}
    ${next([
      ['Philosophy', '/philosophy/#motion', 'compass', 'How gestures and springs fit together'],
      ['Utilities', '/utilities/', 'utils', 'useSpring, useInertia, useReducedMotion'],
      ['Styling', '/styling/', 'palette', 'Transitions on parts and states'],
      ['Accessibility', '/accessibility/', 'a11y', 'Reduced motion, component by component'],
    ])}
  `)
}

// ================================================================ Composition

export function composition() {
  const figure = `<figure class="doc-figure hb-slots" aria-label="The slots of a card">
    <div class="hb-card" aria-hidden="true">
      <div class="hb-card-head">
        <div><span class="hb-slot s-title">title</span><span class="hb-slot s-desc">description</span></div>
        <span class="hb-slot s-action">action</span>
      </div>
      <span class="hb-slot s-default">default (children)</span>
      <span class="hb-slot s-footer">footer</span>
    </div>
    <ul class="hb-slot-legend">
      <li><b>Slots</b> are places a component leaves open for your content: text, your own markup, or other components.</li>
      <li>A card has five. Each component page lists its slots in the <b>API reference</b>.</li>
      <li>You fill them the way your framework fills any component.</li>
    </ul>
  </figure>`
  const fill: Partial<Record<Fw, string>> = {
    react: `<Card
  title="Upgrade to Team"
  description="Shared libraries for everyone."
  action={<Badge>$24</Badge>}
  footer={<button data-slot="button">Upgrade</button>}
>
  Ten seats and a private Figma kit.
</Card>`,
    vue: `<Card>
  <template #title>Upgrade to Team</template>
  <template #description>Shared libraries for everyone.</template>
  <template #action><Badge>$24</Badge></template>
  Ten seats and a private Figma kit.
  <template #footer><button data-slot="button">Upgrade</button></template>
</Card>`,
    svelte: `<Card>
  {#snippet title()}Upgrade to Team{/snippet}
  {#snippet description()}Shared libraries for everyone.{/snippet}
  {#snippet action()}<Badge>$24</Badge>{/snippet}
  Ten seats and a private Figma kit.
  {#snippet footer()}<button data-slot="button">Upgrade</button>{/snippet}
</Card>`,
    solid: `<Card
  title="Upgrade to Team"
  description="Shared libraries for everyone."
  action={<Badge>$24</Badge>}
  footer={<button data-slot="button">Upgrade</button>}
>
  Ten seats and a private Figma kit.
</Card>`,
    angular: `<us-card>
  <span slot="title">Upgrade to Team</span>
  <span slot="description">Shared libraries for everyone.</span>
  <us-badge slot="action">$24</us-badge>
  Ten seats and a private Figma kit.
  <button slot="footer" data-slot="button">Upgrade</button>
</us-card>`,
    web: `<us-card>
  <span slot="title">Upgrade to Team</span>
  <span slot="description">Shared libraries for everyone.</span>
  <us-badge slot="action">$24</us-badge>
  Ten seats and a private Figma kit.
  <button slot="footer" data-slot="button">Upgrade</button>
</us-card>`,
  }
  const wire: Partial<Record<Fw, string>> = {
    react: `const [range, setRange] = useState(['7d'])

<Card title="Revenue" action={
  <ToggleGroup items={ranges} value={range} onValueChange={(e) => setRange(e.value)} />
}>
  <AreaChart series={series} data={rows[range[0]]} />
</Card>`,
    vue: `<script setup lang="ts">
const range = ref(['7d'])
</script>

<template>
  <Card>
    <template #title>Revenue</template>
    <template #action>
      <ToggleGroup :items="ranges" :value="range" @value-change="range = $event.value" />
    </template>
    <AreaChart :series="series" :data="rows[range[0]]" />
  </Card>
</template>`,
    svelte: `<script lang="ts">
  let range = $state(['7d'])
</script>

<Card>
  {#snippet title()}Revenue{/snippet}
  {#snippet action()}
    <ToggleGroup items={ranges} value={range} onvaluechange={(e) => (range = e.value)} />
  {/snippet}
  <AreaChart series={series} data={rows[range[0]]} />
</Card>`,
    solid: `const [range, setRange] = createSignal(['7d'])

<Card title="Revenue" action={
  <ToggleGroup items={ranges} value={range()} onValueChange={(e) => setRange(e.value)} />
}>
  <AreaChart series={series} data={rows[range()[0]]} />
</Card>`,
    angular: `<us-card>
  <span slot="title">Revenue</span>
  <us-toggle-group slot="action" [items]="ranges" [value]="range()"
    (valueChange)="range.set($event.value)" />
  <us-area-chart [series]="series" [data]="rows[range()[0]]" />
</us-card>`,
    web: `const toggle = document.querySelector('us-toggle-group')
const chart = document.querySelector('us-area-chart')
toggle.addEventListener('valuechange', (e) => {
  chart.data = rows[e.detail.value[0]]
})`,
  }
  const partsUse: Partial<Record<Fw, string>> = {
    react: `import {
  ContextMenuRoot, ContextMenuTarget, ContextMenuContent, ContextMenuItem, ContextMenuSeparator,
} from './components/uispace/context-menu-parts'

<ContextMenuRoot onSelect={(e) => run(e.item.id)}>
  <ContextMenuTarget><FileCard file={file} /></ContextMenuTarget>
  <ContextMenuContent>
    <ContextMenuItem value="copy">Copy</ContextMenuItem>
    <ContextMenuItem value="rename">Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="delete" danger>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>`,
    vue: `<ContextMenuRoot @select="(e) => run(e.item.id)">
  <ContextMenuTarget><FileCard :file="file" /></ContextMenuTarget>
  <ContextMenuContent>
    <ContextMenuItem value="copy">Copy</ContextMenuItem>
    <ContextMenuItem value="rename">Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="delete" danger>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>`,
    svelte: `<ContextMenuRoot onselect={(e) => run(e.item.id)}>
  <ContextMenuTarget><FileCard {file} /></ContextMenuTarget>
  <ContextMenuContent>
    <ContextMenuItem value="copy">Copy</ContextMenuItem>
    <ContextMenuItem value="rename">Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="delete" danger={true}>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>`,
    solid: `<ContextMenuRoot onSelect={(e) => run(e.item.id)}>
  <ContextMenuTarget><FileCard file={file()} /></ContextMenuTarget>
  <ContextMenuContent>
    <ContextMenuItem value="copy">Copy</ContextMenuItem>
    <ContextMenuItem value="rename">Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="delete" danger>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>`,
    angular: `// imports: [ContextMenuParts]
<us-context-menu-root (select)="run($event.item.id)">
  <us-context-menu-target><app-file-card [file]="file" /></us-context-menu-target>
  <us-context-menu-content>
    <us-context-menu-item value="copy">Copy</us-context-menu-item>
    <us-context-menu-item value="rename">Rename</us-context-menu-item>
    <us-context-menu-separator />
    <us-context-menu-item value="delete" [danger]="true">Delete</us-context-menu-item>
  </us-context-menu-content>
</us-context-menu-root>`,
    web: `import { defineContextMenuParts } from './components/uispace/context-menu-parts'

defineContextMenuParts()
// <us-context-menu-root>
//   <us-context-menu-target>…</us-context-menu-target>
//   <us-context-menu-content>
//     <us-context-menu-item value="copy">Copy</us-context-menu-item>
//     <us-context-menu-item value="delete" danger>Delete</us-context-menu-item>
//   </us-context-menu-content>
// </us-context-menu-root>
document.querySelector('us-context-menu-root')!
  .addEventListener('select', (e) => run((e as CustomEvent).detail.item.id))`,
  }
  return page('hb-composition', `
    ${head('Composition', 'Components are made to go inside each other. Slots take your content, props and events connect one component to the next, and the blocks show how far that goes.')}
    ${figure}
    ${h2('slots', 'Fill the slots', 'slots')}
    ${p('Slots are filled with your framework\'s own syntax: props and children in React and Solid, named templates in Vue, snippets in Svelte, and elements with a <code>slot</code> attribute in Angular and Web Components. An empty slot renders nothing extra.')}
    ${fwSnippet(fill, { react: 'Plan.tsx', vue: 'Plan.vue', svelte: 'Plan.svelte', solid: 'Plan.tsx', angular: 'plan.html', web: 'index.html' })}
    ${h2('events', 'Wire one component to another', 'wiring')}
    ${p('Components hold state but don\'t share it on their own. Pass a value in, listen for the change, and hand it to the next one. Events always carry their payload as an object (<code>{ value }</code>, <code>{ id }</code>…), named the same in every framework:')}
    ${fwSnippet(wire, { react: 'Revenue.tsx', vue: 'Revenue.vue', svelte: 'Revenue.svelte', solid: 'Revenue.tsx', angular: 'revenue.html', web: 'main.ts' })}
    ${table(['Framework', 'An event called <code>valueChange</code> is…'], [
      ['React, Solid', '<code>onValueChange</code> prop'],
      ['Vue', '<code>@value-change</code> (<code>emit(\'valueChange\')</code>)'],
      ['Svelte', '<code>onvaluechange</code> prop'],
      ['Angular', '<code>(valueChange)</code> output'],
      ['Web Components', '<code>valuechange</code> DOM event, payload in <code>event.detail</code>'],
    ])}
    ${h2('puzzle', 'Arrange the parts', 'parts')}
    ${p('Some components also come as parts, like UI SDK\'s primitives: a <code>Root</code> that holds the behaviour, and parts you place inside it in any order, wrap in your own markup or leave out. The ready-made component is built from the same parts, so you can start with it and switch when you need another layout.')}
    <figure class="doc-figure hb-parts" aria-label="A context menu written as parts">
      <div class="hb-parts-root">
        <span class="hb-parts-tag">ContextMenuRoot</span>
        <span class="hb-parts-note">holds the open state, the keys and the position</span>
        <div class="hb-parts-kids">
          <span class="hb-part">Target <small>your area</small></span>
          <div class="hb-parts-root inner">
            <span class="hb-parts-tag">Content</span>
            <div class="hb-parts-kids">
              <span class="hb-part">Item <small>value="copy"</small></span>
              <span class="hb-part">Item <small>value="rename"</small></span>
              <span class="hb-part dim">Separator</span>
              <span class="hb-part">Item <small>danger</small></span>
            </div>
          </div>
        </div>
      </div>
      <figcaption>The root shares its controller with the parts inside it (context in React, Vue, Svelte and Solid; the root component in Angular; the root element in Web Components). The controller finds each part by its <code>data-slot</code>, so a part can sit anywhere inside, or appear later in a popover.</figcaption>
    </figure>
    ${fwSnippet(partsUse, { react: 'FileMenu.tsx', vue: 'FileMenu.vue', svelte: 'FileMenu.svelte', solid: 'FileMenu.tsx', angular: 'file-menu.ts', web: 'main.ts' })}
    ${p('Components that come as parts: ' + [['emoji-picker', 'Emoji picker'], ['context-menu', 'Context menu'], ['editable', 'Editable'], ['file-upload', 'File upload'], ['prompt-input', 'Prompt input'], ['sidebar', 'Sidebar'], ['tour', 'Tour']].map(([s, n]) => `<a href="/c/${s}/#parts">${n}</a>`).join(', ') + '. Each page has a Parts section and a running example. The kanban takes <code>card</code> and <code>header</code> slots instead, so its cards are yours while it keeps the columns.')}
    ${h2('blocks', 'Learn from the blocks', 'blocks')}
    ${p('The composed blocks (dashboards, settings pages, checkout, file managers) are built exactly this way: uispace components placed in a layout and wired with props and events, with no private hooks between them. Open any block\'s code to see a worked example, then take it apart. Two rules they follow are worth copying: a component that is already a card (a stat card, a calendar) goes straight into the grid, while charts and lists go inside a panel and drop their own card, so you never get a card inside a card.')}
    ${callout('palette', 'Plain buttons inside your markup', 'A <code>&lt;button&gt;</code> you put into a slot is unstyled until you give it <code>data-slot="button"</code> (with <code>data-variant</code> for other looks), or mark a container <code>data-us-plain</code> so every plain button inside it looks like the theme\'s button.')}
    ${next([
      ['Customization', '/customization/', 'wrench', 'Change the markup, add variants'],
      ['Forms', '/forms/', 'form', 'Value in, change out, with any form library'],
      ['TypeScript', '/typescript/', 'braces', 'Types for props, slots and events'],
      ['Blocks', '/browse/block/', 'blocks', 'Worked examples of composition'],
    ])}
  `)
}

// ================================================================ CSS frameworks

/** Each framework's layers around uispace's, bottom (loses) to top (wins), as the page sets them up. */
const STACKS: { name: string; below: string[]; above: string[]; note: string }[] = [
  { name: 'Tailwind CSS', below: ['theme', 'base'], above: ['components', 'utilities'], note: 'one @layer line' },
  { name: 'UnoCSS', below: ['properties', 'theme', 'base'], above: ['shortcuts', 'default'], note: 'nothing to set up' },
  { name: 'Panda CSS', below: ['reset', 'base'], above: ['tokens', 'recipes', 'utilities'], note: 'one @layer line' },
  { name: 'StyleX', below: [], above: ['StyleX (no layer)'], note: 'nothing to set up' },
  { name: 'vanilla-extract, CSS Modules, Sass', below: [], above: ['your CSS (no layer)'], note: 'nothing to set up' },
  { name: 'Bootstrap', below: ['its reset'], above: ['its classes', 'your CSS (no layer)'], note: 'nothing to set up' },
]

export function cssFrameworks() {
  const chip = (t: string, cls = '') => `<span class="hb-chip ${cls}">${t}</span>`
  const stacks = `<figure class="doc-figure hb-stacks" aria-label="Where each framework's layers sit around uispace's">
    <div class="hb-stack-head"><span>Framework</span><span>below uispace: resets and base styles</span><span></span><span>above uispace: utilities and your classes</span></div>
    ${STACKS.map((st) => `<div class="hb-stack-row">
      <b>${st.name}<small>${st.note}</small></b>
      <span class="hb-stack-side">${st.below.map((l) => chip(l)).join('') || chip('none', 'none')}</span>
      <span class="hb-stack-side">${chip('uispace', 'us')}</span>
      <span class="hb-stack-side">${st.above.map((l) => chip(l, 'up')).join('')}</span>
    </div>`).join('')}
    <figcaption>Left to right is the order styles win in. A framework's reset goes under the theme, so it can't flatten a component; its utilities go over it, so a class you pass always wins. CSS outside any layer is already over everything.</figcaption>
  </figure>`
  const checks = cssChecks as { checked: string; uispace: string; results: Record<string, { label: string; pkg: string; version?: string; without: boolean; themed: boolean; wins: boolean }> }
  const rows = Object.values(checks.results)
  const yes = (v: boolean) => (v ? '<span class="hb-yes">yes</span>' : '<span class="hb-no">no</span>')
  const results = table(['Set up as below', 'Tested with', 'Theme kept', 'Your class wins'], rows.filter((r) => !r.without).map((r) => [r.label, `<code>${r.pkg} ${r.version ?? ''}</code>`, yes(r.themed), yes(r.wins)]))
  const without = table(['Left out', 'Theme kept', 'Your class wins', 'Why'], rows.filter((r) => r.without).map((r) => [r.label, yes(r.themed), yes(r.wins),
    'uispace\'s layer comes after <code>utilities</code>, so the theme beats a utility']))
  const tw = `/* app.css */
@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;
@import "tailwindcss";
@import "@uispace/theme";`
  const unoCfg = `// uno.config.ts
import { defineConfig } from 'unocss'
import presetWind4 from '@unocss/preset-wind4'

export default defineConfig({
  presets: [presetWind4()],
  outputToCssLayers: true, // UnoCSS's layers become CSS layers
})`
  const unoCss = `/* app.css, imported before virtual:uno.css */
@layer properties, theme, base, uispace-helpers, ui-sdk, uispace, shortcuts, default;
@import "@uispace/theme";`
  const panda = `/* app.css */
@layer reset, base, uispace-helpers, ui-sdk, uispace, tokens, recipes, utilities;
@import "@uispace/theme";`
  const pandaUse = `import { css } from '../styled-system/css'

<StatCard className={css({ borderRadius: '0', mt: '6' })} … />`
  const stylex = `import * as stylex from '@stylexjs/stylex'

const styles = stylex.create({ card: { borderRadius: 0, marginTop: 24 } })

<StatCard className={stylex.props(styles.card).className} … />`
  const stylexLayers = `// vite.config.ts: if you turn on StyleX's layers, put uispace's before them
stylex.vite({ useCSSLayers: { before: ['uispace-helpers', 'ui-sdk', 'uispace'] } })`
  const ve = `// card.css.ts
import { style } from '@vanilla-extract/css'
export const card = style({ borderRadius: 0, marginTop: 24 })

// Page.tsx
<StatCard className={card} … />`
  const mod = `/* Card.module.css */
.card { border-radius: 0; margin-top: 24px; }

/* Page.tsx */
<StatCard className={styles.card} … />`
  const bs = `/* app.css */
@import "bootstrap/dist/css/bootstrap.css";
@import "@uispace/theme";`
  const whole = `<!-- index.html, app.html, nuxt.config, your root layout… -->
<html lang="en" data-us>`
  const accent = `/* shadcn/ui */
[data-us] {
  --ui-primary: var(--primary);
  --ui-primary-foreground: var(--primary-foreground);
  --ui-radius: var(--radius);
}

/* Nuxt UI */
[data-us] { --ui-primary: var(--ui-color-primary-500); }`
  const scheme = `/* where your app turns dark */
html.dark-mode { color-scheme: dark; }`
  const needs: Record<string, string> = { webawesome: 'load a theme file (<code>styles/themes/default.css</code>), not <code>webawesome.css</code>, which styles every bare button' }
  const accents: Record<string, string> = {
    mui: '--mui-palette-primary-main', mantine: '--mantine-primary-color-filled', heroui: '--accent', vuetify: 'rgb(var(--v-theme-primary))', elementplus: '--el-color-primary', primevue: '--p-primary-color', primeng: '--p-primary-color',
    quasar: '--q-primary', bootstrap: '--bs-primary', daisyui: '--color-primary', bulma: '--bulma-primary', webawesome: '--wa-color-brand-fill-loud', ngmaterial: '--mat-sys-primary', flowbitesvelte: '--color-primary-700',
  }
  const lit = (id: string) => { const [x, name, c] = FW.find(([y]) => y === id)!; return `<span class="fw-logo" data-lit style="--fw:${c}" title="${name}">${fwMark(x)}</span>` }
  const beside29 = table(['Library', 'For', 'To set up', 'Its colour, for <code>--ui-primary</code>'], besideChecks.libs.map((l) => [`${l.name} <small class="hb-version">${l.version}</small>`, `<span class="hb-fws">${l.frameworks.map(lit).join('')}</span>`, needs[l.id] ?? '<span class="hb-yes">nothing</span>', accents[l.id] ? `<code>${accents[l.id]}</code>` : '']))
  const shot = (src: string, title: string, note: string) => `<figure class="hb-beside-shot"><img src="/beside/${src}.webp" width="640" height="511" alt="${title}: ${note}" decoding="async"><figcaption><b>${title}</b> ${note}</figcaption></figure>`
  const beside = `<div class="hb-beside">${shot('reset-over', 'Before 0.4', 'Chakra UI\'s reset took the padding and borders off')}${shot('reset-under', 'Now', 'the same page, nothing to set up')}</div>`
  return page('hb-css-frameworks', `
    ${head('CSS frameworks', 'uispace works beside Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract, CSS Modules and Bootstrap. One rule covers them all: a framework\'s reset goes below the theme, its utilities above it.')}
    ${stacks}
    ${h2('check', 'Checked in fresh projects', 'checked')}
    ${p(`Each setup on this page was installed into a new Vite project with uispace ${checks.uispace} and built, then two things were measured in a browser: a uispace button still has the theme's fill, padding and radius (the framework's reset didn't flatten it), and a class from the framework on a uispace component beats the theme. Checked on ${checks.checked}; <code>pnpm test:css</code> runs it again.`)}
    ${results}
    ${p('And Tailwind with its one line left out, which is what that line is for:')}
    ${without}
    ${h2('layers', 'The rule', 'rule')}
    ${p('The theme keeps its styles in two cascade layers, <code>uispace-helpers</code> and <code>uispace</code>. <code>ui-sdk</code> holds the few rules UI SDK adds by itself. Between layers, the later one wins whatever the specificity, and CSS in no layer wins over every layer (<a href="/styling/#cascade">Styling</a> draws it). So a framework that uses layers needs one <code>@layer</code> line, before any import, naming its reset layers, then uispace\'s, then its utility layers. A framework whose CSS is in no layer needs nothing: its classes win, and the theme puts itself back over its reset.')}
    ${h2('wind', 'Tailwind CSS', 'tailwind')}
    ${p('Tailwind v4 declares <code>theme</code>, <code>base</code>, <code>components</code> and <code>utilities</code>, with Preflight, its reset, in <code>base</code> (<a href="https://tailwindcss.com/docs/preflight">Tailwind docs</a>). Declare the order once, then utilities in a component\'s <code>className</code> win:')}
    ${snippet(tw, 'app.css')}
    ${h2('blocks', 'Beside shadcn/ui, Nuxt UI and other libraries', 'beside')}
    ${p('Import <code>@uispace/theme</code> and use both. The theme styles uispace components and nothing else: each has <code>data-us</code> on its root, and every rule asks for it. It also puts itself back over the other library\'s page-wide reset, whichever loads first.')}
    ${beside}
    ${p('Building with uispace alone, or writing UI SDK primitives by hand? Put <code>data-us</code> on <code>&lt;html&gt;</code>, and the theme dresses the whole page: bare primitives too, with its variables on <code>:root</code> and light and dark following the system. On any other element it does that for what is inside.')}
    ${snippet(whole, 'index.html')}
    ${p('uispace can take the other library\'s colours. Set its variables on <code>[data-us]</code>:')}
    ${snippet(accent, 'app.css')}
    ${p('It turns dark with the page, by <code>color-scheme</code>, a <code>dark</code> class, <code>data-theme="dark"</code>, or Quasar\'s and Carbon\'s own classes. Ant Design, Fluent UI, Naive UI and NG-ZORRO change their own colours without telling the page, so say it where you switch:')}
    ${snippet(scheme, 'app.css')}
    ${h2('check', 'Library by library', 'libraries')}
    ${p(`${besideChecks.libs.length} popular libraries, each on one page with uispace ${besideChecks.uispace}, set up its own usual way, its CSS before ours and after. In every one the library kept every computed style and uispace looked as it does alone. A uispace popup inside the library's dialog opened on top, took typing and a choice, and Escape closed the popup and not the dialog. Checked on ${besideChecks.checked} with <code>pnpm test:beside</code>; shadcn/ui, shadcn-vue, shadcn-svelte and Nuxt UI are checked in projects of their own.`)}
    ${beside29}
    ${p('A colour in the table goes on <code>[data-us]</code> as above. Radix Themes (<code>--accent-9</code>), Fluent UI and Carbon keep theirs on their provider, so use it inside one; for the rest, write the colour itself.')}
    ${h2('layers', 'UnoCSS', 'unocss')}
    ${p('UnoCSS works as it comes: it writes plain, unlayered CSS, so its utilities win and the theme stays over its reset. If you turn on <code>outputToCssLayers</code> its layers become CSS layers, which you order (<a href="https://unocss.dev/config/layers">UnoCSS docs</a>); with <code>presetWind4</code> they are <code>properties</code>, <code>theme</code> and <code>base</code> under the theme, <code>shortcuts</code> and <code>default</code> (the utilities) over it.')}
    ${snippet(unoCfg, 'uno.config.ts')}
    ${snippet(unoCss, 'app.css')}
    ${h2('layers', 'Panda CSS', 'panda')}
    ${p('Panda puts everything in <code>reset</code>, <code>base</code>, <code>tokens</code>, <code>recipes</code> and <code>utilities</code>, and its entry CSS declares their order (<a href="https://panda-css.com/docs/concepts/cascade-layers">Panda docs</a>). Add uispace\'s layers after <code>base</code>:')}
    ${snippet(panda, 'app.css')}
    ${snippet(pandaUse, 'Page.tsx')}
    ${h2('code', 'StyleX', 'stylex')}
    ${p('StyleX writes its CSS in no layer by default, so it beats the theme with nothing to set up: pass the class <code>stylex.props()</code> returns to the component.')}
    ${snippet(stylex, 'Page.tsx')}
    ${p('With <code>useCSSLayers</code> on, StyleX moves into layers of its own; name uispace\'s in <code>before</code> so StyleX still wins (<a href="https://stylexjs.com/docs/api/configuration/babel-plugin/">StyleX docs</a>).')}
    ${snippet(stylexLayers, 'vite.config.ts')}
    ${h2('file', 'vanilla-extract, CSS Modules, Sass and plain CSS', 'unlayered')}
    ${p('All of these write CSS in no layer, so a class from them beats the theme as it is. vanilla-extract can put styles in layers too (<a href="https://vanilla-extract.style/documentation/api/layer/">vanilla-extract docs</a>); if you do, order them after uispace\'s.')}
    ${snippet(ve, 'card.css.ts')}
    ${snippet(mod, 'Card.module.css')}
    ${h2('package', 'Bootstrap, and other CSS with a reset', 'bootstrap')}
    ${p('Nothing to set up. A reset in no layer (<code>button { … }</code>, <code>p { … }</code>, Vite\'s starter CSS) would beat a theme in layers, so the theme ends with one unlayered rule that gives uispace\'s parts back their layered look. It weighs less than any class or attribute, so a class of yours still wins; a bare <code>p</code> or <code>h2</code> rule of yours doesn\'t reach inside a component unless the element has a class.')}
    ${snippet(bs, 'app.css')}
    ${h2('faq', 'Questions', 'faq')}
    ${faqList(PAGE_FAQ['css-frameworks'])}
    ${next([
      ['Styling', '/styling/', 'palette', 'A class, parts by name, state, variables'],
      ['Animation', '/animation/', 'animated', 'What moves, and how to change it'],
      ['Themes and modes', '/themes/', 'sun', 'Colours, radius and springs for everything'],
      ['Customization', '/customization/', 'wrench', 'Add a variant, change the markup'],
    ])}
  `)
}

// ================================================================ Customization

export function customization() {
  const ladder: [IconName, string, string, string][] = [
    ['palette', 'The look', 'Your CSS, selecting <code>data-slot</code> and state', 'Nothing to merge on update'],
    ['vars', 'A tone, a size, a colour', 'CSS variables and theme tokens', 'Nothing to merge on update'],
    ['props', 'Which variant, which items', 'Props the component already has', 'Nothing to merge on update'],
    ['file', 'The markup and its parts', 'Edit your copied component file', 'Merge your edits when you update it'],
    ['command', 'The behaviour itself', 'Write your own markup on the same controller, or a new one', 'You own it'],
  ]
  const figure = `<figure class="doc-figure hb-ladder" aria-label="Where each kind of change goes">
    <ol>${ladder.map(([i, what, where, cost], n) => `<li style="--n:${n}"><span class="hb-ladder-icon">${icon(i)}</span><span><b>${what}</b><small>${where}</small></span><em>${cost}</em></li>`).join('')}</ol>
    <figcaption>Start at the top and go down only when you need to. Each step down gives you more control and asks a little more of you when uispace updates.</figcaption>
  </figure>`
  const variantCss = `/* A "brand" tone for the alert, in your stylesheet */
[data-slot="alert"][data-variant="brand"] {
  --alert-tone: oklch(0.62 0.19 300);
}`
  const variantTs: Partial<Record<Fw, string>> = {
    react: `// components/uispace/alert.tsx: widen the prop, keep the rest
export interface AlertProps {
  variant?: AlertVariant | 'brand'
  // …
}`,
    vue: `<!-- components/uispace/alert.vue -->
<script setup lang="ts">
const props = defineProps<{ variant?: AlertVariant | 'brand' }>()
</script>`,
    svelte: `<!-- components/uispace/alert.svelte -->
<script lang="ts">
  let { variant }: { variant?: AlertVariant | 'brand' } = $props()
</script>`,
    solid: `// components/uispace/alert.tsx
export interface AlertProps {
  variant?: AlertVariant | 'brand'
  // …
}`,
    angular: `// components/uispace/alert.ts
readonly variant = input<AlertVariant | 'brand'>()`,
    web: `// components/uispace/alert.ts: the element reads any string from the attribute
document.querySelector('us-alert')!.setAttribute('variant', 'brand')`,
  }
  const markup = `<div role="alert" data-slot="alert" data-variant={state.variant ?? 'default'}>
  <span data-slot="alert-icon" aria-hidden="true">{props.icon}</span>
  <div data-slot="alert-title">{props.title}</div>
+ <small data-slot="alert-meta">{props.meta}</small>   {/* a part of your own */}
  <div data-slot="alert-description">{props.children}</div>
</div>`
  const own = `import { createToggleGroup } from '@uispace/core/toggle-group'

// Same behaviour (roving focus, arrow keys, the springing pill), your markup.
const group = createToggleGroup({ items, value: ['grid'], onValueChange: (e) => save(e.value) })
group.mount(document.querySelector('#view-switch')!)
group.subscribe(() => render(group.getState()))`
  return page('hb-customization', `
    ${head('Customization', 'Everything in uispace can be changed, and most changes need no fork: the look is CSS, the details are props, and the markup is a file in your project.')}
    ${figure}
    ${h2('sparkles', 'Add a variant', 'variant')}
    ${p('Variants are a prop that becomes a <code>data-variant</code> attribute, so a new one is mostly CSS. Give it a look:')}
    ${snippet(variantCss, 'app.css')}
    ${p('Then let the prop accept it in your copy of the component. The controller passes the value through to <code>data-variant</code>, so nothing else changes:')}
    ${fwSnippet(variantTs, { react: 'alert.tsx', vue: 'alert.vue', svelte: 'alert.svelte', solid: 'alert.tsx', angular: 'alert.ts', web: 'main.ts' })}
    ${h2('file', 'Change the markup', 'markup')}
    ${p('The component file is yours: wrap parts, reorder them, add elements of your own, add classes or ARIA attributes. Keep the <code>data-slot</code> names on the parts you keep, so the theme still styles them, and keep the <code>ref</code> on the root, so the controller can mount.')}
    ${snippet(markup, 'alert.tsx')}
    ${h2('history', 'Take updates', 'updates')}
    ${p('Fixes to behaviour arrive with <code>pnpm update @uispace/core</code> and need nothing from you. A change to a component\'s markup arrives when you add it again with the CLI\'s <code>--overwrite</code> flag. Commit your edits first, overwrite, and let your diff show what changed, so you keep what you added.')}
    ${snippet('git commit -am "My alert changes"\nnpx shadcn@latest add @uispace/alert --overwrite\ngit diff   # keep your lines, take the new ones', 'terminal')}
    ${h2('command', 'Same behaviour, different markup', 'own-markup')}
    ${p('When the markup you need is nothing like the component\'s, keep the controller and write your own markup on it. Controllers don\'t know about any framework: create one, mount it on your root element, render from its state.')}
    ${snippet(own, 'view-switch.ts')}
    ${callout('a11y', 'Keep what makes it accessible', 'Roles, <code>aria-*</code> attributes, <code>tabindex</code> and the labels in the markup are part of how a component works for keyboard and screen-reader users. Move them with the element when you restructure, and run axe on the result.')}
    ${next([
      ['Styling', '/styling/', 'palette', 'Parts, states and variables'],
      ['Philosophy', '/philosophy/', 'compass', 'Why markup is copied and behaviour installed'],
      ['CLI', '/cli/', 'terminal', 'Adding and updating components'],
      ['TypeScript', '/typescript/', 'braces', 'Where the types come from'],
    ])}
  `)
}

// ================================================================ TypeScript

export function typescript() {
  const figure = `<figure class="doc-figure hb-types" aria-label="Where a component's types come from">
    <div class="hb-type-col">
      <span class="hb-type-head">${icon('command')}<code>@uispace/core/toggle-group</code></span>
      <code class="hb-type">type ToggleOption</code>
      <code class="hb-type">interface ToggleGroupState</code>
      <code class="hb-type">function createToggleGroup(options)</code>
    </div>
    <span class="hb-type-arrow" aria-hidden="true">${icon('next')}</span>
    <div class="hb-type-col yours">
      <span class="hb-type-head">${icon('file')}<code>components/uispace/toggle-group.tsx</code></span>
      <code class="hb-type">interface ToggleGroupProps {</code>
      <code class="hb-type in">items: ToggleOption[]</code>
      <code class="hb-type in">value?: string[]</code>
      <code class="hb-type in">onValueChange?: (e: { value: string[] }) =&gt; void</code>
      <code class="hb-type">}</code>
    </div>
    <span class="hb-type-arrow" aria-hidden="true">${icon('next')}</span>
    <div class="hb-type-col">
      <span class="hb-type-head">${icon('browse')}<code>your app</code></span>
      <code class="hb-type">&lt;ToggleGroup items={…} /&gt;</code>
      <code class="hb-type ok">${icon('check')}checked as you type</code>
    </div>
    <figcaption>The data types live in core, next to the behaviour that uses them. Your component file imports them and declares its props in your framework's own way, so your editor knows every prop, slot and event payload.</figcaption>
  </figure>`
  const props: Partial<Record<Fw, string>> = {
    react: `import type { ComponentProps } from 'react'
import { ToggleGroup, type ToggleGroupProps } from './components/uispace/toggle-group'
import type { ToggleOption } from '@uispace/core/toggle-group'

const ranges: ToggleOption[] = [{ value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }]

// Build on a component's props
type RangePickerProps = Omit<ToggleGroupProps, 'items'> & { compact?: boolean }
// …or read them off the component
type Same = ComponentProps<typeof ToggleGroup>`,
    vue: `<script setup lang="ts">
import type { ToggleOption } from '@uispace/core/toggle-group'
import ToggleGroup from './components/uispace/toggle-group.vue'

const ranges: ToggleOption[] = [{ value: '7d', label: '7 days' }]
// Props come from defineProps<{ items: ToggleOption[]; value?: string[] }> in the file,
// and the event from defineEmits<{ valueChange: [event: { value: string[] }] }>
</script>`,
    svelte: `<script lang="ts">
  import type { ComponentProps } from 'svelte'
  import ToggleGroup from './components/uispace/toggle-group.svelte'
  import type { ToggleOption } from '@uispace/core/toggle-group'

  const ranges: ToggleOption[] = [{ value: '7d', label: '7 days' }]
  type Props = ComponentProps<typeof ToggleGroup>
</script>`,
    solid: `import type { ComponentProps } from 'solid-js'
import { ToggleGroup, type ToggleGroupProps } from './components/uispace/toggle-group'
import type { ToggleOption } from '@uispace/core/toggle-group'

const ranges: ToggleOption[] = [{ value: '7d', label: '7 days' }]
type RangePickerProps = Omit<ToggleGroupProps, 'items'>`,
    angular: `// Inputs and outputs are signals: input.required<ToggleOption[]>(), input<string[]>(),
// output<{ value: string[] }>(), so templates are checked against them.
import type { ToggleOption } from '@uispace/core/toggle-group'

readonly ranges: ToggleOption[] = [{ value: '7d', label: '7 days' }]`,
    web: `import { ToggleGroupElement, defineToggleGroup } from './components/uispace/toggle-group'
import type { ToggleOption } from '@uispace/core/toggle-group'

defineToggleGroup()
const group = document.querySelector<ToggleGroupElement>('us-toggle-group')!
group.items = [{ value: '7d', label: '7 days' }] satisfies ToggleOption[]
group.addEventListener('valuechange', (e) => console.log((e as CustomEvent<{ value: string[] }>).detail.value))`,
  }
  const ctrl = `import { createNumberTicker, type NumberTickerState } from '@uispace/core/number-ticker'

const ticker = createNumberTicker({ value: 0 })
const state: NumberTickerState = ticker.getState()   // { chars, label, … }
ticker.setValue(1280)                                // one typed setter per prop`
  return page('hb-typescript', `
    ${head('TypeScript', 'uispace is written in TypeScript, and every component file it gives you is typed for your framework: props, slots and event payloads, checked in strict mode.')}
    ${figure}
    ${h2('file', 'Your component file is typed', 'files')}
    ${p('Each framework gets its own kind of file: <code>.tsx</code> for React and Solid, a Vue single-file component with <code>lang="ts"</code>, a Svelte component with <code>lang="ts"</code>, an Angular standalone component and a custom element class in <code>.ts</code>. Before a release every generated file is type-checked with <code>strict: true</code>, the way your app would see it.')}
    ${h2('braces', 'Using the types', 'using')}
    ${fwSnippet(props, { react: 'RangePicker.tsx', vue: 'RangePicker.vue', svelte: 'RangePicker.svelte', solid: 'RangePicker.tsx', angular: 'range-picker.ts', web: 'main.ts' })}
    ${h2('events', 'Event payloads', 'events')}
    ${p('An event\'s payload is always an object, never a bare value, so it can grow without breaking you: <code>{ value }</code> for changes, <code>{ id }</code> for selections, <code>{ duration }</code> for a finished timer. Each component page lists its events and their payload types in the API reference.')}
    ${h2('command', 'Controller types', 'controllers')}
    ${p('Each <code>@uispace/core/&lt;slug&gt;</code> module exports its controller and the types around it: the options it takes, the state it renders and the shapes of its data (<code>ToggleOption</code>, <code>AlertVariant</code>, <code>AgendaEvent</code>…). You need them when you build on a controller directly:')}
    ${snippet(ctrl, 'ticker.ts')}
    ${callout('info', 'No TypeScript?', 'The components work the same from JavaScript. Vue and Svelte files can drop <code>lang="ts"</code>, and the React, Solid and Web files can be renamed to <code>.jsx</code> or <code>.js</code> once the type annotations are removed. Nothing at runtime depends on them.')}
    ${next([
      ['Composition', '/composition/', 'puzzle', 'Slots, props and events together'],
      ['Customization', '/customization/', 'wrench', 'Widening a prop, adding a part'],
      ['Philosophy', '/philosophy/#controller', 'compass', 'The controller shape every component shares'],
      ['Utilities', '/utilities/', 'utils', 'Typed reactive helpers'],
    ])}
  `)
}

// ================================================================ Dates and times

export function datesAndTimes() {
  const DATE = '2026-11-02'
  const at = new Date(`${DATE}T14:30:00`)
  const locales: [string, string][] = [['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['de-DE', 'German'], ['ja-JP', 'Japanese'], ['ms-MY', 'Malay']]
  const figure = `<figure class="doc-figure hb-dates" aria-label="One value, shown in five locales">
    <div class="hb-date-value">
      <span class="hb-date-label">The value</span>
      <code>"${DATE}"</code><small>a date</small>
      <code>"${DATE}T14:30"</code><small>a date and a time</small>
      <code>["2026-10-12", "2026-10-16"]</code><small>a range</small>
    </div>
    <span class="ph-marrow" aria-hidden="true">${icon('next')}</span>
    <div class="hb-date-shown">
      <span class="hb-date-label">What people see</span>
      ${locales.map(([l, n]) => `<div class="hb-date-row"><span>${n}</span><b>${new Intl.DateTimeFormat(l, { dateStyle: 'medium' }).format(at)}</b><b>${new Intl.DateTimeFormat(l, { timeStyle: 'short' }).format(at)}</b></div>`).join('')}
    </div>
    <figcaption>Values are plain ISO strings in the local calendar, so they mean the same date everywhere and go straight into a form or a database. What people see follows their locale, or the <code>locale</code> you pass.</figcaption>
  </figure>`
  const picker = `import { DatePicker, DatePickerInput, DatePickerTrigger, DatePickerContent } from '@ui-sdk/react/date-picker'

<DatePicker
  mode="range"
  defaultValue={['2026-10-12', '2026-10-16']}
  min="2026-10-01"
  unavailable={[{ weekday: [0, 6] }, '2026-10-20']}
  locale="en-GB"
  name="stay"
>
  <DatePickerInput aria-label="Check in" />
  <DatePickerInput end aria-label="Check out" />
  <DatePickerTrigger data-variant="ghost">…</DatePickerTrigger>
  <DatePickerContent>{/* the calendar parts */}</DatePickerContent>
</DatePicker>`
  const ago: Partial<Record<Fw, string>> = {
    react: `import { useTimeAgo, useNow } from '@uispace/react'

const label = useTimeAgo(comment.createdAt)            // "3 minutes ago", kept true
const now = useNow({ interval: 60_000, initial: serverNow })`,
    vue: `import { useTimeAgo, useNow } from '@uispace/vue'

const label = useTimeAgo(() => comment.createdAt)
const now = useNow({ interval: 60_000, initial: serverNow })`,
    svelte: `import { useTimeAgo, useNow } from '@uispace/svelte'

const label = useTimeAgo(() => comment.createdAt)
const now = useNow({ interval: 60_000, initial: serverNow })`,
    solid: `import { useTimeAgo, useNow } from '@uispace/solid'

const label = useTimeAgo(() => comment.createdAt)
const now = useNow({ interval: 60_000, initial: serverNow })`,
    angular: `import { injectTimeAgo, injectNow } from '@uispace/angular'

readonly label = injectTimeAgo(() => this.comment().createdAt)
readonly now = injectNow({ interval: 60_000 })`,
    web: `import { createTimeAgo } from '@uispace/web'

const label = createTimeAgo(comment.createdAt)
label.subscribe((text) => (el.textContent = text))`,
  }
  return page('hb-dates-page', `
    ${head('Dates and times', 'Calendars, pickers, clocks and relative times, all speaking one format: ISO strings in, ISO strings out, and the reader\'s own locale on screen.')}
    ${figure}
    ${h2('form', 'Pickers and inputs', 'pickers')}
    ${p('<a href="/c/calendar/">Calendar</a>, <a href="/c/date-picker/">Date picker</a>, <a href="/c/date-input/">Date input</a> and <a href="/c/time-input/">Time input</a> are UI SDK primitives, styled by the theme. They share one set of rules:')}
    ${table(['Prop', 'Takes'], [
      ['<code>value</code> / <code>defaultValue</code>', '<code>"2026-11-02"</code>; with <code>granularity="minute"</code>, <code>"2026-11-02T14:30"</code>; in <code>mode="range"</code> a pair; in <code>mode="multiple"</code> a sorted list'],
      ['<code>min</code>, <code>max</code>', 'ISO dates; anything outside can\'t be picked or focused, and typed dates outside are invalid'],
      ['<code>unavailable</code>', 'a date, <code>{ from, to }</code>, <code>{ weekday: [0, 6] }</code> (0 is Sunday), <code>{ before }</code>, <code>{ after }</code>, a function, or a list of these'],
      ['<code>locale</code>', 'the order, separators, month names and clock; the page\'s language when left out'],
      ['<code>hourCycle</code>', '<code>12</code> or <code>24</code> on time inputs, to override the locale\'s clock'],
      ['<code>name</code>', 'joins a <code>&lt;form&gt;</code>: the ISO value is what submits'],
    ])}
    ${snippet(picker, 'Booking.tsx')}
    ${p('Digits are always 0 to 9 and the calendar is always the Gregorian one, so a value typed in Tokyo means the same day in Berlin.')}
    ${h2('history', 'Showing time', 'showing')}
    ${table(['Component', 'For', 'Takes'], [
      ['<a href="/c/relative-time/">Relative time</a>', '"3 minutes ago" that stays true, re-rendering only when the words change', '<code>date</code> (a <code>Date</code>, timestamp or ISO string), <code>locale</code>'],
      ['<a href="/c/mini-calendar/">Mini calendar</a>', 'a week strip for picking a day', '<code>value</code> (ISO date), <code>locale</code>, <code>valueChange</code>'],
      ['<a href="/c/agenda/">Agenda</a>', 'a day of events on an hour grid, with a line for now', '<code>events</code>, <code>day</code>, <code>from</code>, <code>to</code>, <code>now</code>'],
      ['<a href="/c/flip-clock/">Flip clock</a>', 'split-flap digits for the time or a countdown', '<code>to</code>: a timestamp to count down to, or nothing for the time now'],
      ['<a href="/c/timer/">Timer</a>', 'a countdown with a ring', '<code>duration</code>, <code>complete</code>'],
    ])}
    ${h2('utils', 'In your own code', 'utilities')}
    ${p('The same clock is available as utilities. <code>useTimeAgo</code> ticks every second near now and less often as the date gets older; <code>useNow</code> ticks at the interval you choose and takes an <code>initial</code> time, so the server and the browser render the same thing.')}
    ${fwSnippet(ago, { react: 'Comment.tsx', vue: 'Comment.vue', svelte: 'Comment.svelte', solid: 'Comment.tsx', angular: 'comment.ts', web: 'main.ts' })}
    ${callout('globe', 'Time zones', 'Picker values have no time zone: <code>"2026-11-02T14:30"</code> is half past two wherever the reader is. Store it with the zone it was meant in (or convert it to UTC on your server) when the difference matters, as it does for meetings, and keep plain dates (birthdays, check-in days) as they are.')}
    ${next([
      ['Forms', '/forms/', 'form', 'Pickers in a form, with validation'],
      ['Server rendering', '/server-rendering/', 'server', 'Rendering times on the server'],
      ['Utilities', '/utilities/', 'utils', 'useNow, useTimeAgo and the rest'],
      ['Date picker', '/c/date-picker/', 'calendar', 'Every example, in your framework'],
    ])}
  `)
}

// ================================================================ Server rendering

export function serverRendering() {
  const steps: [IconName, string, string, string][] = [
    ['server', 'On the server', 'The controller is created from your props and the template renders from its first state. No DOM, no window: just HTML.', 'server'],
    ['browse', 'In the browser', 'The page shows that HTML at once. Your framework hydrates it and the same controller state renders again, so nothing jumps.', 'client'],
    ['plug', 'After hydration', 'The adapter calls mount: listeners are bound, sizes measured, timers and observers started.', 'client'],
    ['animated', 'From then on', 'State changes animate on springs. Maps, charts and canvases draw their first frame here.', 'client'],
  ]
  const figure = `<figure class="doc-figure hb-ssr" aria-label="What happens on the server and in the browser">
    <ol class="hb-ssr-steps">${steps.map(([i, t, d, where]) => `<li class="${where}"><span class="hb-ssr-where">${where === 'server' ? 'Server' : 'Browser'}</span><span class="ph-step-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    <figcaption>Everything that needs a real page (pointer events, measuring, animation) waits for <code>mount</code>, which every adapter calls only in the browser. That is why the same component file works in Next.js, Nuxt, SvelteKit, SolidStart and Angular SSR.</figcaption>
  </figure>`
  const rows: string[][] = [
    ['React', '<code>useEffect</code>; files start with <code>\'use client\'</code>', 'Next.js App Router, Remix, TanStack Start'],
    ['Vue', '<code>onMounted</code>', 'Nuxt'],
    ['Svelte', '<code>onMount</code>', 'SvelteKit'],
    ['Solid', 'after the first render settles (<code>onSettled</code>)', 'SolidStart'],
    ['Angular', '<code>afterNextRender</code>', 'Angular SSR, Analog'],
    ['Web Components', 'when the element connects', 'client only: call <code>defineX()</code> in the browser'],
  ]
  const next_ = `// app/page.tsx: a server component can render uispace components directly.
// Each component file carries 'use client', so Next.js sends its JavaScript to the browser.
import { NumberTicker } from '@/components/uispace/number-ticker'

export default async function Page() {
  const { total } = await getStats()
  return <NumberTicker value={total} />
}`
  return page('hb-ssr-page', `
    ${head('Server rendering', 'uispace components render on the server like any other component in your framework, and come alive once the page reaches the browser.')}
    ${figure}
    ${h2('plug', 'Where each framework mounts', 'frameworks')}
    ${table(['Framework', 'Mounts in', 'Works with'], rows.map((r, i) => [`${i < 5 ? '' : ''}${r[0]}`, r[1], r[2]]))}
    ${p('React\'s files are marked <code>\'use client\'</code> because they use state and effects. A server component can still render them and pass them props, as here:')}
    ${snippet(next_, 'app/page.tsx')}
    ${h2('check', 'What renders on the server', 'what-renders')}
    ${p('The full markup does: text, lists, labels, ARIA attributes and the parts the theme styles, so the first paint looks right and is readable before any JavaScript runs. What waits for the browser is what needs one: the position of a sliding pill (measured from the items), chart tooltips, map tiles and canvases, and anything animated.')}
    ${h2('utils', 'Utilities are safe on the server', 'utilities')}
    ${p('Every utility has an <code>initialState</code> it returns on the server and during hydration, and starts listening only when something subscribes in the browser: <code>useMediaQuery</code> reports <code>false</code>, <code>useElementSize</code> reports zero (or the <code>initial</code> size you pass), <code>useNow</code> reports the <code>initial</code> time you give it. Pass the values you know (the request\'s time, a cookie with the colour scheme) to keep server and browser in step.')}
    ${callout('history', 'Times and the server\'s clock', '<a href="/c/relative-time/">Relative time</a> renders "3 minutes ago" from the server\'s clock, then corrects itself in the browser if they disagree. Give <code>useNow</code> an <code>initial</code> time from the request when you render times yourself, so the two agree from the start.')}
    ${callout('scheme', 'Dark mode without a flash', 'The theme follows the system with CSS alone, so nothing flashes on load. If people pick a scheme, read it from a cookie on the server and set <code>data-us-scheme</code> on <code>&lt;html&gt;</code> there; <a href="/dark-mode/">Dark mode</a> has the snippet for each framework.')}
    ${next([
      ['Dark mode', '/dark-mode/', 'scheme', 'Schemes without a flash on load'],
      ['Dates and times', '/dates-and-times/', 'calendar', 'Times that agree on server and browser'],
      ['Installation', '/installation/', 'install', 'Set up uispace in your app'],
      ['Philosophy', '/philosophy/#controller', 'compass', 'Why mount waits for the browser'],
    ])}
  `)
}
