// A page for each utility (/utilities/<slug>/), like VueUse: a live demo, usage in the six
// frameworks (printed from one small description in utils-data.ts), its options, what it
// returns and what it does on the server. utilities.ts runs the demos.
import { icon, type IconName } from './icons'
import { snippet, head, next } from './docs-pages'
import { UTILS, GROUPS, utilByName, utilName, type Fw, type Util, type Use } from './utils-data'

const FWS: Fw[] = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const FW_LABEL: Record<Fw, string> = { react: 'React', vue: 'Vue', svelte: 'Svelte', solid: 'Solid', angular: 'Angular', web: 'Web Components' }
const h2 = (i: IconName, t: string, id?: string) => `<h2 class="doc-h2"${id ? ` id="${id}"` : ''}>${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const table = (cols: string[], rows: string[][]) =>
  `<div class="dp-table-wrap"><table class="dp-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const fwSnippet = (code: Partial<Record<Fw, string>>, file: Partial<Record<Fw, string>>) =>
  FWS.filter((f) => code[f]).map((f) => snippet(code[f]!, file[f] ?? '').replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')
/** The name in whichever framework the sidebar has picked. */
export const fwName = (n: string) => FWS.map((f) => `<code data-fw-code="${f}">${utilName(f, n)}</code>`).join('')
export const utilHref = (u: Util) => `/utilities/${u.slug}/`

// ---------------------------------------------------------------- live demos (run by utilities.ts)

export const DEMOS: Record<string, [IconName, string]> = {
  keys: ['keyboard', `<div class="ut-keys" data-ut-out><span class="ut-hint">Hold a few keys…</span></div>`],
  hotkey: ['command', `<div class="ut-hotkey"><kbd data-slot="kbd" data-ut-combo>⌘K</kbd><b data-ut-out>0</b><small>presses</small></div>`],
  pointer: ['pointer', `<div class="ut-pad" data-ut-target><i class="ut-dot"></i><code data-ut-out>0, 0</code></div>`],
  idle: ['timer', `<div class="ut-idle"><span class="ut-status" data-ut-out>Active</span><small>Idle after 5 s without a move or key</small></div>`],
  size: ['ruler', `<div class="ut-resize" data-ut-target><code data-ut-out>0 × 0</code><small>Drag the corner</small></div>`],
  intersection: ['eye', `<div class="ut-scroll-wrap"><div class="ut-scroll ut-io" data-ut-root tabindex="0" aria-label="Scroll to find the card">${'<p>Keep scrolling</p>'.repeat(5)}<div class="ut-io-card" data-ut-target>Here I am</div>${'<p>Past it</p>'.repeat(5)}</div><code data-ut-out>Off screen · 0%</code></div>`],
  scroll: ['steps', `<div class="ut-scroll-wrap"><div class="ut-bar"><i data-ut-bar></i></div><div class="ut-scroll" data-ut-target tabindex="0" aria-label="Scrollable list">${Array.from({ length: 14 }, (_, i) => `<p>Row ${i + 1}</p>`).join('')}</div><code data-ut-out>0%</code></div>`],
  mediaquery: ['monitor', `<ul class="ut-mq">${['(hover: hover)', '(prefers-color-scheme: dark)', '(min-width: 1024px)', '(prefers-reduced-motion: reduce)', '(pointer: coarse)'].map((q) => `<li data-mq="${q}"><code>${q}</code><b>no</b></li>`).join('')}</ul>`],
  breakpoints: ['monitor', `<div class="ut-bps" data-ut-out>${['sm', 'md', 'lg', 'xl', '2xl'].map((k) => `<span data-bp="${k}">${k}</span>`).join('')}</div>`],
  spring: ['animated', `<div class="ut-track" data-ut-target><i class="ut-ball"></i></div><small class="ut-hint">Click anywhere on the track</small>`],
  reducedmotion: ['animated', `<div class="ut-rm"><div class="ut-rm-lane"><i data-ut-target></i></div><span class="ut-status" data-ut-out>Full motion</span><small>Turn on Reduce motion in your system settings to see it change</small></div>`],
  inertia: ['hand', `<div class="ut-arena"><div class="ut-puck" data-ut-target>Throw me</div></div>`],
  parallax: ['eye', `<div class="ut-parallax" data-ut-target><i class="l1"></i><i class="l2"></i><i class="l3"></i></div>`],
  clipboard: ['copy', `<div class="ut-copy"><code>npx shadcn add @uispace/dock</code><button type="button" data-slot="button" data-size="sm" data-ut-btn>Copy</button></div>`],
  storage: ['attrs', `<div class="ut-store"><button type="button" data-slot="button" data-size="sm" data-ut-btn>Liked <b data-ut-out>0</b> times</button><small>Reload the page: it remembers</small></div>`],
  dark: ['scheme', `<div class="ut-dark"><div class="ut-dark-preview" data-ut-target><b>Inbox</b><span>3 new messages</span><i></i></div><div class="ut-dark-pick" role="group" aria-label="Scheme of the preview">${['light', 'dark', 'system'].map((s) => `<button type="button" data-slot="button" data-variant="ghost" data-size="sm" data-scheme="${s}" aria-pressed="false">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div></div>`],
  now: ['clock', `<div class="ut-ago"><b data-ut-out>--:--:--</b><small>ticking once a second</small></div>`],
  timeago: ['clock', `<div class="ut-ago"><b data-ut-out>just now</b><small>since you opened this page</small></div>`],
  focustrap: ['a11y', `<div class="ut-trap"><div class="ut-trap-box" data-ut-target><input class="ut-trap-input" aria-label="Name" placeholder="Name"><button type="button" data-slot="button" data-size="sm">Save</button><button type="button" data-slot="button" data-size="sm" data-ut-off>Release</button></div><button type="button" data-slot="button" data-ut-on>Trap focus here</button><small data-ut-out>Tab moves freely</small></div>`],
}

/** A live card: the utility running for real, with its name and what it gives. */
export const demoCard = (u: Util, link = false) => {
  const [i, body] = DEMOS[u.demo!]
  const name = `<span class="dp-idea-icon">${icon(i)}</span>${fwName(u.name)}`
  return `<div class="ut-card" data-ut="${u.demo}"><div class="ut-head">${link ? `<a href="${utilHref(u)}">${name}</a>` : name}</div><div class="ut-body">${body}</div>${link ? `<p>${u.what}</p>` : ''}</div>`
}

// ---------------------------------------------------------------- usage, printed per framework

const segs = (line: string) => line.split(/(\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})/).filter(Boolean).map((s) => (s.startsWith('{') ? { e: s.slice(1, -1) } : { t: s }))
const compound = (u: Use) => !!u.methods?.length
const pascal = (s: string) => s[0].toUpperCase() + s.slice(1)

/** The state, read in each framework. */
const state = (f: Fw, u: Use) => {
  const base = compound(u) ? 'state' : u.v
  return { react: base, vue: base, svelte: `${base}.current`, solid: `${base}()`, angular: compound(u) ? `${u.v}.state()` : `${u.v}()`, web: 's' }[f]
}
const expr = (f: Fw, u: Use, e: string) => e.replace(/\$/g, state(f, u))
const call = (f: Fw, u: Use, c: string) => (f === 'angular' || f === 'web' ? `${u.v}.${c}` : c)
const targetArg = (f: Fw, t: string) => ({ react: t, vue: t, svelte: `() => ${t}`, solid: `() => ${t}`, angular: `() => this.${t}()`, web: t }[f])
const args = (f: Fw, u: Use) => (u.args ?? '').replace('TARGET', u.target ? targetArg(f, u.target) : '')
const text = (f: Fw, u: Use, line: string) =>
  segs(line).map((s) => ('t' in s ? s.t : f === 'vue' || f === 'angular' ? `{{ ${expr(f, u, s.e!)} }}` : `{${expr(f, u, s.e!)}}`)).join('')
/** The line as a JS template literal, for styles and Web Components. */
const literal = (f: Fw, u: Use, line: string) => '`' + segs(line).map((s) => ('t' in s ? s.t : `\${${expr(f, u, s.e!)}}`)).join('') + '`'
/** Angular templates take no template literals: concatenate. */
const concat = (u: Use, line: string) => segs(line).map((s) => ('t' in s ? `'${s.t}'` : `(${expr('angular', u, s.e!)})`)).join(' + ')

function usage(util: Util): Partial<Record<Fw, string>> {
  if (util.code) return util.code
  const u = util.use!
  const comp = pascal(u.v)
  const used = (u.methods ?? []).filter((m) => (u.buttons ?? []).some(([, c]) => c.startsWith(`${m}(`)))
  const decl = (f: Fw) => (compound(u) ? `const { state${used.length ? `, ${used.join(', ')}` : ''} } = ${utilName(f, util.name)}(${args(f, u)})` : `const ${u.v} = ${utilName(f, util.name)}(${args(f, u)})`)
  const btns = (f: Fw, ind: string) => (u.buttons ?? []).map(([label, c]) => {
    const ng = c.includes('=>') ? `${label.toLowerCase()}()` : call(f, u, c)
    const on = { react: `onClick={() => ${call(f, u, c)}}`, solid: `onClick={() => ${call(f, u, c)}}`, svelte: `onclick={() => ${call(f, u, c)}}`, vue: `@click="${call(f, u, c).replace(/"/g, "'")}"`, angular: `(click)="${ng}"`, web: '' }[f]
    return `\n${ind}<button ${on}>${label}</button>`
  }).join('')
  const lines = (f: Fw, ind: string) => u.lines.map((l) => `\n${ind}<p>${text(f, u, l)}</p>`).join('')
  const styleAttr = (f: Fw) => {
    if (!u.style) return ''
    const [prop, val] = u.style
    return { react: ` style={{ ${prop}: ${literal(f, u, val)} }}`, solid: ` style={{ ${prop}: ${literal(f, u, val)} }}`, vue: ` :style="{ ${prop}: ${literal(f, u, val)} }"`, svelte: ` style:${prop}={${literal(f, u, val)}}`, angular: ` [style.${prop}]="${concat(u, val)}"`, web: '' }[f]
  }
  const el = u.target
  const kids = (f: Fw, ind: string) => `${lines(f, ind)}${btns(f, ind)}`
  const react = `${el ? "import { useRef } from 'react'\n" : ''}import { ${utilName('react', util.name)} } from '@uispace/react'

export function ${comp}() {${el ? `\n  const ${el} = useRef<HTMLDivElement>(null)` : ''}
  ${decl('react')}

  return (
    <div${el ? ` ref={${el}}` : ''}${styleAttr('react')}>${kids('react', '      ')}
    </div>
  )
}`
  const vue = `<script setup lang="ts">
${el ? "import { useTemplateRef } from 'vue'\n" : ''}import { ${utilName('vue', util.name)} } from '@uispace/vue'
${el ? `\nconst ${el} = useTemplateRef<HTMLDivElement>('${el}')` : ''}
${decl('vue')}
</script>

<template>
  <div${el ? ` ref="${el}"` : ''}${styleAttr('vue')}>${kids('vue', '    ')}
  </div>
</template>`
  const svelte = `<script lang="ts">
  import { ${utilName('svelte', util.name)} } from '@uispace/svelte'
${el ? `\n  let ${el} = $state<HTMLDivElement>()` : ''}
  ${decl('svelte')}
</script>

<div${el ? ` bind:this={${el}}` : ''}${styleAttr('svelte')}>${kids('svelte', '  ')}
</div>`
  const solid = `import { ${utilName('solid', util.name)} } from '@uispace/solid'

export function ${comp}() {${el ? `\n  let ${el}: HTMLDivElement | undefined` : ''}
  ${decl('solid')}

  return (
    <div${el ? ` ref={(e) => (${el} = e)}` : ''}${styleAttr('solid')}>${kids('solid', '      ')}
    </div>
  )
}`
  const angular = `import { Component${el ? ', ElementRef, viewChild' : ''} } from '@angular/core'
import { ${utilName('angular', util.name)} } from '@uispace/angular'

@Component({
  selector: 'app-${u.v.toLowerCase()}',
  template: \`
    <div${el ? ` #${el}` : ''}${styleAttr('angular')}>${kids('angular', '      ')}
    </div>
  \`,
})
export class ${comp} {${el ? `\n  ${el} = viewChild<ElementRef<HTMLElement>>('${el}')` : ''}
  ${u.v} = ${utilName('angular', util.name)}(${args('angular', u)})${[...u.lines, u.style?.[1] ?? ''].some((l) => l.includes('Math.')) ? '\n  protected readonly Math = Math // templates see only what the class exposes' : ''}${(u.buttons ?? []).filter(([, c]) => c.includes('=>')).map(([label, c]) => `\n\n  ${label.toLowerCase()}() {\n    this.${u.v}.${c}\n  }`).join('')}
}`
  const webSet = [
    ...u.lines.map((l, i) => `  ${u.lines.length > 1 ? `out[${i}]` : 'out'}.textContent = ${literal('web', u, l)}`),
    ...(u.style ? [`  ${el ?? 'box'}.style.${u.style[0]} = ${literal('web', u, u.style[1])}`] : []),
  ]
  const web = `import { ${utilName('web', util.name)} } from '@uispace/web'
${el || u.style ? `\nconst ${el ?? 'box'} = document.querySelector<HTMLElement>('#${el ?? 'box'}')!` : ''}
const out = document.${u.lines.length > 1 ? "querySelectorAll('p')" : "querySelector('p')!"}
const ${u.v} = ${utilName('web', util.name)}(${args('web', u)})
${u.v}.subscribe((s) => {
${webSet.join('\n')}
})${(u.buttons ?? []).map(([label, c]) => `\ndocument.querySelector('#${label.toLowerCase()}')!.addEventListener('click', () => ${call('web', u, c)})`).join('')}`
  return { react, vue, svelte, solid, angular, web }
}

const FILES = (n: string): Record<Fw, string> => ({ react: `${n}.tsx`, vue: `${n}.vue`, svelte: `${n}.svelte`, solid: `${n}.tsx`, angular: `${n.toLowerCase()}.ts`, web: 'main.ts' })

// ---------------------------------------------------------------- the page

export function utilPage(slug: string) {
  const u = UTILS.find((x) => x.slug === slug)!
  const comp = u.code ? 'Search' : pascal(u.use!.v)
  const sig = (f: Fw) => (f === 'web' ? u.sig : u.sig.replace(/^create\w+|^bindHotkey/, utilName(f, u.name)))
  const rows = (fields: [string, string, string][]) => fields.map(([n, t, d]) => [`<code>${n}</code>`, `<code>${t.replace(/</g, '&lt;')}</code>`, d])
  const params = u.params.length
    ? table(['Option', 'Type', 'Default', 'What it does'], u.params.map(([n, t, d, w]) => [`<code>${n}</code>`, `<code>${t.replace(/</g, '&lt;')}</code>`, d ? `<code>${d}</code>` : '<small>required</small>', w]))
    : p('It takes no options.')
  const reading: Record<Fw, string> = {
    react: 'The hook returns the state itself; the component re-renders when it changes.',
    vue: 'It returns a read-only ref (templates unwrap it; in script, read <code>.value</code>).',
    svelte: 'It returns an object whose <code>.current</code> is reactive state.',
    solid: 'It returns an accessor: call it to read, inside JSX or an effect.',
    angular: 'It returns a signal; call it in the template or a computed. Call it in an injection context (a constructor or field).',
    web: 'It returns a source: <code>get()</code> reads it now, <code>subscribe()</code> hears every change and returns the function that stops it.',
  }
  const methodsNote = u.methods?.length ? ` Methods (${u.methods.map(([n]) => `<code>${n.replace(/\(.*/, '')}</code>`).join(', ')}) sit beside <code>state</code>.` : ''
  const related = u.related.map(utilByName)
  const index = UTILS.indexOf(u)
  const prev = UTILS[index - 1], after = UTILS[index + 1]
  return `<div class="page doc dp ut-page ut-one">
    <nav class="ut-crumb" aria-label="Breadcrumb"><a href="/utilities/">${icon('utils')}Utilities</a><span>${u.group}</span></nav>
    ${head(fwName(u.name), u.lede)}
    <p class="ut-also">${FWS.map((f) => `<span><small>${FW_LABEL[f]}</small><code>${utilName(f, u.name)}</code></span>`).join('')}</p>
    ${u.demo ? `${h2('play', 'Demo')}<div class="ut-grid ut-solo">${demoCard(u)}</div>` : ''}
    ${h2('code', 'Usage')}
    ${p(`Import it from your framework's package; Web Components (and plain JavaScript) use the <code>${utilName('web', u.name)}</code> source it wraps.`)}
    ${fwSnippet(usage(u), FILES(comp))}
    ${FWS.map((f) => `<p class="dp-p" data-fw-code="${f}">${reading[f]}${u.fields.length ? methodsNote : ''}</p>`).join('')}
    ${(u.notes ?? []).map(p).join('')}
    ${h2('braces', 'Type', 'type')}
    ${FWS.map((f) => `<div data-fw-code="${f}">${snippet(sig(f), FW_LABEL[f])}</div>`).join('')}
    ${h2('wrench', 'Options', 'options')}
    ${params}
    ${u.fields.length ? `${h2('package', 'Returns', 'returns')}${table(['Field', 'Type', 'What it holds'], rows(u.fields))}` : ''}
    ${u.methods?.length ? `${h2('command', 'Methods', 'methods')}${table(['Method', 'Returns', 'What it does'], rows(u.methods))}` : ''}
    ${h2('server', 'On the server', 'ssr')}
    <div class="ut-ssr"><span>${icon('server')}</span><p>${u.ssr}</p></div>
    ${h2('layers', 'Related', 'related')}
    <div class="ut-related">${related.map((r) => `<a href="${utilHref(r)}">${fwName(r.name)}<small>${r.what}</small></a>`).join('')}</div>
    ${next([
      ...(prev ? [[fwName(prev.name), utilHref(prev), 'arrow', 'Previous'] as [string, string, IconName, string]] : []),
      ...(after ? [[fwName(after.name), utilHref(after), 'arrow', 'Next'] as [string, string, IconName, string]] : [['All utilities', '/utilities/', 'utils', 'Back to the overview'] as [string, string, IconName, string]]),
    ])}
  </div>`
}

const GROUP_ICON: Record<string, IconName> = { 'Input and keys': 'keyboard', 'Layout': 'ruler', Motion: 'animated', 'Browser and state': 'attrs' }

/** The sidebar's utilities: a collapsible per group (open on the current one's group). */
export const sidebarUtils = (current: string) => GROUPS.map((g) => {
  const items = UTILS.filter((u) => u.group === g)
  const open = items.some((u) => u.slug === current)
  return `<ui-collapsible class="side-group" data-slot="collapsible" data-kind="util-${g.split(' ')[0].toLowerCase()}"${open ? ' default-open data-open' : ''}>
      <ui-collapsible-trigger><button type="button" class="side-summary" data-slot="collapsible-trigger" aria-expanded="${open}"${open ? ' data-open' : ''}>${icon(GROUP_ICON[g])}<span>${g}</span><small>${items.length}</small></button></ui-collapsible-trigger>
      <ui-collapsible-panel data-slot="collapsible-panel"${open ? ' data-open' : ' hidden'}><div class="side-items">${items
        .map((u) => `<a class="side-item" href="${utilHref(u)}" data-search="${`${u.name} use${u.name} ${u.slug} utility ${g}`.toLowerCase()}"${u.slug === current ? ' aria-current="page"' : ''}><span>use${u.name}</span></a>`).join('')}</div></ui-collapsible-panel>
    </ui-collapsible>`
}).join('')

export const utilMeta = (slug: string) => {
  const u = UTILS.find((x) => x.slug === slug)
  return u && { title: `use${u.name} · Utilities for React, Vue, Svelte, Solid, Angular | uispace`, description: `use${u.name} for React, Vue, Svelte, Solid, Angular and Web Components. ${u.lede.replace(/<[^>]+>/g, '')}` }
}
