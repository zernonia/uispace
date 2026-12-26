// The guide pages of the Docs: CLI, Dark mode, Utilities, Forms, Registry and llms.txt. Like the
// others, each has a picture of what it explains, drawn in HTML and SVG so it pre-renders and
// follows the theme. Code that differs by framework is one snippet per framework, switched by CSS.
import { icon, fwMark, type IconName } from './icons'
import { snippet, head, next, FW, faqList } from './docs-pages'
import { PAGE_FAQ } from './seo'
import { registryUrl, registriesJson } from './render'
import { UTILS, utilName } from './utils-data'
import { demoCard, utilHref } from './docs-utils'

const SITE = 'https://uispace.dev'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
type Fw = 'react' | 'vue' | 'svelte' | 'solid' | 'angular' | 'web'
const FWS: Fw[] = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']

/** One snippet per framework; the sidebar's framework switch shows one. */
const fwSnippet = (code: Partial<Record<Fw, string>>, file: Partial<Record<Fw, string>>) =>
  FWS.filter((f) => code[f]).map((f) => snippet(code[f]!, file[f] ?? '').replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')

const h2 = (i: IconName, t: string, id?: string) => `<h2 class="doc-h2"${id ? ` id="${id}"` : ''}>${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const table = (cols: string[], rows: string[][]) =>
  `<div class="dp-table-wrap"><table class="dp-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

// ---------------------------------------------------------------- CLI

export function cli() {
  const tree = `<div class="dp-tree" aria-label="What the command writes">
    <div class="dp-tree-row"><span>${icon('tree')}</span><b>my-app/</b></div>
    <div class="dp-tree-row in1 add"><span>${icon('file')}</span>components.json <i>registries</i></div>
    <div class="dp-tree-row in1 add"><span>${icon('package')}</span>package.json <i>+ @uispace/core, animejs</i></div>
    <div class="dp-tree-row in1"><span>${icon('tree')}</span>src/</div>
    <div class="dp-tree-row in2 add"><span>${icon('palette')}</span>app.css <i>@import "@uispace/theme/scoped"</i></div>
    <div class="dp-tree-row in2"><span>${icon('tree')}</span>components/uispace/</div>
    <div class="dp-tree-row in3 new"><span>${icon('file')}</span>pricing-slider.tsx <i>new</i></div>
  </div>`
  const term = `<div class="dp-term" aria-label="The CLI adding a component">
    <div class="dp-term-bar"><i></i><i></i><i></i><span>terminal</span></div>
    <pre><code><b>$</b> npx shadcn@latest add @uispace/pricing-slider
<span class="ok">✔</span> Checking registry.
<span class="ok">✔</span> Installing dependencies.
<span class="ok">✔</span> Updating src/app.css
<span class="ok">✔</span> Created 1 file:
  - src/components/uispace/pricing-slider.tsx</code></pre>
  </div>`
  const add: Partial<Record<Fw, string>> = {
    react: 'npx shadcn@latest add @uispace/pricing-slider @uispace/number-ticker',
    vue: 'npx shadcn-vue@latest add @uispace/pricing-slider @uispace/number-ticker',
    svelte: `npx shadcn-svelte@latest add ${registryUrl('svelte', 'pricing-slider')}`,
  }
  const reg = (f: Fw) => `{\n  "$schema": "https://ui.shadcn.com/schema.json",\n  ${registriesJson(f).replace(/\n/g, '\n  ')}\n}`
  return `<div class="page doc dp">
    ${head('CLI', 'uispace is a shadcn registry, so the shadcn CLI you may already use adds any component, block or page template: the file, its packages and the theme, in one command.')}
    <figure class="doc-figure dp-cli">${term}<div class="dp-cli-arrow" aria-hidden="true">${icon('arrow')}</div>${tree}
      <figcaption>The CLI reads the item from uispace's registry, writes the component into your project and installs what it needs. The file is yours from then on.</figcaption></figure>
    ${h2('file', 'Point components.json at uispace', 'components-json')}
    ${p('Once per project, add uispace to the <code>registries</code> in <code>components.json</code>. Then the CLI knows what <code>@uispace/</code> names mean. Pick your framework in the sidebar.')}
    ${fwSnippet({ react: reg('react'), vue: reg('vue') }, { react: 'components.json', vue: 'components.json' })}
    <p class="dp-p" data-fw-code="svelte">shadcn-svelte doesn't read <code>@namespace</code> names yet, so you add items by their URL and skip this step.</p>
    ${(['solid', 'angular', 'web'] as Fw[]).map((f) => `<p class="dp-p" data-fw-code="${f}">Solid, Angular and Web Components don't have a shadcn CLI yet. Copy a component from its page, or read its files from <a href="/registry/#framework-json">the per-framework JSON</a>; <a href="/installation/">Installation</a> has the four steps.</p>`).join('')}
    ${h2('install', 'Add what you need')}
    ${p('Name as many items as you like. A block or page template brings the components it is built from with it.')}
    ${fwSnippet(add, { react: 'terminal', vue: 'terminal', svelte: 'terminal' })}
    ${table(['Flag', 'What it does'], [
      ['<code>--yes</code>, <code>-y</code>', 'Skips the confirmation prompts'],
      ['<code>--overwrite</code>, <code>-o</code>', 'Replaces files that are already there, to take an update'],
      ['<code>--path</code>, <code>-p</code>', 'Writes the files somewhere other than <code>components/uispace/</code>'],
      ['<code>--cwd</code>, <code>-c</code>', 'Runs in another folder, such as a package in a monorepo'],
    ])}
    ${h2('package', 'What gets installed', 'packages')}
    ${p('Your component file imports its behaviour from npm. That is the part you don\'t copy: a fix to a controller reaches you with a package update, while the markup stays yours.')}
    ${table(['Package', 'What you import from it'], [
      ['<code>@uispace/core</code>', 'The controller each component file uses, as <code>@uispace/core/&lt;slug&gt;</code>, plus <a href="/utilities/">utilities</a> at <code>@uispace/core/utils</code>'],
      ['<code>@uispace/theme</code>', 'The stylesheet, imported once: <code>@import "@uispace/theme"</code>'],
      ['<code>@uispace/react</code>, <code>/vue</code>, <code>/svelte</code>…', 'Optional: <code>Motion</code> and the framework\'s <code>useX</code> utilities'],
      ['<code>animejs</code>, <code>@ui-sdk/core</code>', 'Springs and gestures, added when a component uses them'],
    ])}
    ${h2('tree', 'In a monorepo', 'monorepo')}
    ${p('Keep uispace in your shared UI package: put <code>components.json</code> there and run the CLI with <code>--cwd</code>. Import the theme once, in each app\'s entry CSS.')}
    <div class="dp-2">${snippet('npx shadcn@latest add @uispace/pricing-slider --cwd packages/ui', 'terminal', true)}${snippet('/* apps/web/src/app.css */\n@import "@uispace/theme";', 'app.css')}</div>
    ${next([
      ['Registry', '/registry/', 'registry', 'What a registry item holds, for your own tools'],
      ['Installation', '/installation/', 'install', 'Every framework, by hand'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Dark mode

export function darkMode() {
  const states: [IconName, string, string, string][] = [
    ['sun', 'Light', 'data-us-scheme="light"', 'Pinned light, whatever the system says'],
    ['moon', 'Dark', 'data-us-scheme="dark"', 'Pinned dark'],
    ['monitor', 'System', 'no attribute', 'The tokens follow prefers-color-scheme'],
  ]
  const figure = `<figure class="doc-figure dp-dark">
    <div class="dp-dark-states">${states.map(([i, t, a, d]) => `<div class="dp-dark-state"><span class="dp-dark-icon">${icon(i)}</span><b>${t}</b><code>${a}</code><small>${d}</small></div>`).join('')}</div>
    <div class="dp-dark-arrow" aria-hidden="true"></div>
    <div class="dp-dark-out">
      <div class="dp-dark-mini" data-us-scheme="light"><i></i><b>Aa</b><span></span></div>
      <div class="dp-dark-mini" data-us-scheme="dark"><i></i><b>Aa</b><span></span></div>
    </div>
    <figcaption>One attribute on <code>&lt;html&gt;</code> decides. Without it, every token's <code>light-dark()</code> follows the operating system, with no script at all.</figcaption>
  </figure>`
  const toggle: Partial<Record<Fw, string>> = {
    react: `import { useDark } from '@uispace/react'\n\nexport function SchemeSwitch() {\n  const dark = useDark()\n  return (\n    <button onClick={dark.toggle}>\n      {dark.state.dark ? 'Light' : 'Dark'} mode\n    </button>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useDark } from '@uispace/vue'\nconst dark = useDark()\n</script>\n\n<template>\n  <button @click="dark.toggle()">\n    {{ dark.state.value.dark ? 'Light' : 'Dark' }} mode\n  </button>\n</template>`,
    svelte: `<script lang="ts">\n  import { useDark } from '@uispace/svelte'\n  const dark = useDark()\n</script>\n\n<button onclick={() => dark.toggle()}>\n  {dark.state.current.dark ? 'Light' : 'Dark'} mode\n</button>`,
    solid: `import { useDark } from '@uispace/solid'\n\nexport function SchemeSwitch() {\n  const dark = useDark()\n  return (\n    <button onClick={() => dark.toggle()}>\n      {dark.state().dark ? 'Light' : 'Dark'} mode\n    </button>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { injectDark } from '@uispace/angular'\n\n@Component({\n  selector: 'scheme-switch',\n  template: \`<button (click)="dark.toggle()">{{ dark.state().dark ? 'Light' : 'Dark' }} mode</button>\`,\n})\nexport class SchemeSwitch {\n  dark = injectDark()\n}`,
    web: `import { createDark } from '@uispace/web'\n\nconst dark = createDark()\nconst button = document.querySelector('#scheme')!\ndark.subscribe((s) => (button.textContent = s.dark ? 'Light mode' : 'Dark mode'))\nbutton.addEventListener('click', () => dark.toggle())`,
  }
  const files = { react: 'SchemeSwitch.tsx', vue: 'SchemeSwitch.vue', svelte: 'SchemeSwitch.svelte', solid: 'SchemeSwitch.tsx', angular: 'scheme-switch.ts', web: 'main.ts' }
  const noFlash = `<script>\n  // In <head>, before the stylesheet: set the saved choice before the first paint.\n  try {\n    const s = localStorage.getItem('us-scheme')\n    if (s === 'light' || s === 'dark') document.documentElement.dataset.usScheme = s\n  } catch {}\n</script>`
  return `<div class="page doc dp">
    ${head('Dark mode', 'The theme is light and dark from the start. It follows the visitor\'s system on its own; let them choose with one attribute, and keep their choice without a flash of the wrong colours.')}
    ${figure}
    ${h2('monitor', 'Following the system')}
    ${p('Nothing to do. The theme sets <code>color-scheme: light dark</code> and writes every colour with <code>light-dark()</code>, so components switch with the operating system, live, in every framework.')}
    ${h2('scheme', 'Letting people choose')}
    ${p('<code>useDark</code> sets <code>data-us-scheme</code> on <code>&lt;html&gt;</code> for light or dark, removes it for system, remembers the choice in <code>localStorage</code> and keeps following the system while it is set to system. Its <code>state</code> tells you what shows now.')}
    ${fwSnippet(toggle, files)}
    ${p('Prefer a ready-made button? The <a href="/c/theme-toggle/">Theme toggle</a> animates a sun into a moon; give it <code>dark</code> and its change event, and call <code>set</code> from it.')}
    ${h2('timer', 'No flash on load', 'no-flash')}
    <figure class="doc-figure dp-flash" aria-label="When the saved choice is applied">
      <ol class="dp-flash-steps">
        <li><b>HTML arrives</b><small>&lt;head&gt; is parsed</small></li>
        <li class="hot"><b>Inline script</b><small>sets data-us-scheme</small></li>
        <li><b>First paint</b><small>already the right scheme</small></li>
        <li><b>App starts</b><small>useDark reads the same key</small></li>
      </ol>
    </figure>
    ${p('A framework loads after the first paint, so a saved "dark" would show light for a moment. Set the attribute from a tiny script in <code>&lt;head&gt;</code> first; <code>useDark</code> then picks up the same key. If your server renders the page, read the choice from a cookie and render the attribute instead.')}
    ${snippet(noFlash, 'index.html')}
    ${h2('palette', 'One part in one scheme')}
    ${p('<code>data-us-scheme</code> works on any element, not only <code>&lt;html&gt;</code>: a dark sidebar or a light card in a dark page keeps its own scheme, and every component inside follows it.')}
    ${snippet('<aside data-us-scheme="dark">\n  <!-- always dark, in a light or dark page -->\n</aside>', 'index.html')}
    ${next([
      ['Themes and modes', '/themes/', 'palette', 'Colours, radius and motion tokens'],
      ['Utilities', '/utilities/', 'utils', 'useDark and the other helpers'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Utilities

export function utilities() {
  const groups = [...new Set(UTILS.map((u) => u.group))]
  const figure = `<figure class="doc-figure dp-utils-fig">
    <div class="dp-box accent">${icon('braces')}<b>createSpring()</b><small>@uispace/core/utils · get · subscribe · set</small></div>
    <div class="dp-arch-fan" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <ul class="dp-utils-fws">${FW.map(([id, name, c]) => `<li data-for-fw="${id}" style="--fw:${c}"><span class="fw-logo" style="--fw:${c}">${fwMark(id)}</span><span><b>${name}</b><code>${utilName(id as Fw, 'Spring')}()</code></span></li>`).join('')}</ul>
    <figcaption>Each utility is one source in <code>@uispace/core/utils</code>, the shape UI SDK uses for its preferences. Every framework wraps it in a few lines, so a hook behaves the same in all six.</figcaption>
  </figure>`
  const demos = UTILS.filter((u) => u.demo).map((u) => demoCard(u, true)).join('')
  const ref = groups.map((g) => `<h3 class="dp-h3">${g}</h3>${table(['Utility', 'What it gives you', 'Returns'], UTILS.filter((u) => u.group === g).map((u) => [
    `<a href="${utilHref(u)}">${FWS.map((f) => `<code data-fw-code="${f}">${utilName(f, u.name)}</code>`).join('')}</a>`, u.what, u.returns,
  ]))}`).join('')
  const example: Partial<Record<Fw, string>> = {
    react: `import { useRef } from 'react'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/react'\n\nexport function Palette() {\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => setOpen(true))\n  const box = useRef<HTMLDivElement>(null)\n  const size = useElementSize(box)\n\n  return (\n    <div ref={box}>\n      {keys.has('shift') && <p>Shift opens it in a new tab</p>}\n      {size.width < 480 ? <Compact /> : <Full />}\n    </div>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useTemplateRef } from 'vue'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/vue'\n\nconst keys = useMagicKeys()\nuseHotkey('mod+k', () => (open.value = true))\nconst box = useTemplateRef<HTMLDivElement>('box')\nconst size = useElementSize(box)\n</script>\n\n<template>\n  <div ref="box">\n    <p v-if="keys.has('shift')">Shift opens it in a new tab</p>\n    <Compact v-if="size.width < 480" />\n    <Full v-else />\n  </div>\n</template>`,
    svelte: `<script lang="ts">\n  import { useMagicKeys, useHotkey, useElementSize } from '@uispace/svelte'\n\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => (open = true))\n  let box = $state<HTMLDivElement>()\n  const size = useElementSize(() => box)\n</script>\n\n<div bind:this={box}>\n  {#if keys.current.has('shift')}<p>Shift opens it in a new tab</p>{/if}\n  {#if size.current.width < 480}<Compact />{:else}<Full />{/if}\n</div>`,
    solid: `import { Show } from 'solid-js'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/solid'\n\nexport function Palette() {\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => setOpen(true))\n  let box: HTMLDivElement | undefined\n  const size = useElementSize(() => box)\n\n  return (\n    <div ref={(el) => (box = el)}>\n      <Show when={keys().has('shift')}><p>Shift opens it in a new tab</p></Show>\n      <Show when={size().width < 480} fallback={<Full />}><Compact /></Show>\n    </div>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { injectMagicKeys, injectHotkey, injectElementSize } from '@uispace/angular'\n\n@Component({\n  selector: 'app-palette',\n  template: \`\n    @if (keys().has('shift')) { <p>Shift opens it in a new tab</p> }\n    @if (size().width < 480) { <app-compact /> } @else { <app-full /> }\n  \`,\n})\nexport class Palette {\n  keys = injectMagicKeys()\n  size = injectElementSize() // the host element by default\n  constructor() {\n    injectHotkey('mod+k', () => this.open.set(true))\n  }\n}`,
    web: `import { createMagicKeys, bindHotkey, createElementSize } from '@uispace/web'\n\nconst keys = createMagicKeys()\nkeys.subscribe((s) => hint.hidden = !s.has('shift'))\n\nbindHotkey('mod+k', () => palette.showModal())\n\nconst size = createElementSize(document.querySelector('#palette'))\nsize.subscribe(({ width }) => palette.classList.toggle('compact', width < 480))`,
  }
  const own = `import { createSource } from '@uispace/core/utils'\n\n// Online or offline: state, plus listeners that attach while something subscribes.\nexport const createOnline = () =>\n  createSource(true, ({ set }) => {\n    const on = () => set(navigator.onLine)\n    on()\n    addEventListener('online', on)\n    addEventListener('offline', on)\n    return () => {\n      removeEventListener('online', on)\n      removeEventListener('offline', on)\n    }\n  })`
  const ownUse: Partial<Record<Fw, string>> = {
    react: `import { useSource } from '@uispace/react'\nconst online = useSource(useMemo(createOnline, []))`,
    vue: `import { useSource } from '@uispace/vue'\nconst online = useSource(createOnline()) // a Ref<boolean>`,
    svelte: `import { useSource } from '@uispace/svelte'\nconst online = useSource(createOnline()) // online.current`,
    solid: `import { useSource } from '@uispace/solid'\nconst online = useSource(createOnline()) // online()`,
    angular: `import { injectSource } from '@uispace/angular'\nonline = injectSource(createOnline()) // a Signal<boolean>`,
    web: `const online = createOnline()\nonline.subscribe((on) => banner.hidden = on)`,
  }
  return `<div class="page doc dp ut-page">
    ${head('Utilities', 'Small reactive helpers for the things components keep needing: keys and shortcuts, sizes and scroll, springs and throws, storage, the clipboard and the colour scheme. One source each, the same in all six frameworks.')}
    ${figure}
    ${h2('play', 'Try them')}
    ${p('Every card below runs the real utility, live on this page. Open one for its own page: usage in your framework, every option, what it returns and what it does on the server.')}
    <div class="ut-grid">${demos}</div>
    ${h2('code', 'Use them')}
    ${p('Import from your framework\'s package. Hooks that watch an element take a ref (React), a template ref (Vue), a getter (Svelte and Solid) or an ElementRef (Angular, which defaults to the host element).')}
    ${fwSnippet(example, { react: 'Palette.tsx', vue: 'Palette.vue', svelte: 'Palette.svelte', solid: 'Palette.tsx', angular: 'palette.ts', web: 'main.ts' })}
    ${h2('browse', 'Every utility', 'reference')}
    ${ref}
    ${h2('braces', 'How they work, and your own', 'sources')}
    ${p('A source has an <code>initialState</code> (what the server and the first client render show, so hydration matches), <code>get</code> and <code>subscribe</code>. Its listeners attach only while something subscribes and come off when the last one leaves. <code>createSource</code> builds one; <code>useSource</code> reads it in any framework.')}
    <div class="dp-2">${snippet(own, 'online.ts')}<div>${fwSnippet(ownUse, { react: 'App.tsx', vue: 'App.vue', svelte: 'App.svelte', solid: 'App.tsx', angular: 'app.ts', web: 'main.ts' })}</div></div>
    ${next([
      ['Dark mode', '/dark-mode/', 'scheme', 'useDark, without a flash on load'],
      ['Forms', '/forms/', 'form', 'uispace components in your form library'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Forms

export function forms() {
  const figure = `<figure class="doc-figure dp-forms">
    <div class="dp-forms-side"><b>${icon('form')}Your form</b><small>React Hook Form, TanStack Form, VeeValidate, Angular forms or a plain &lt;form&gt;</small></div>
    <div class="dp-forms-wires" aria-hidden="true">
      <div class="dp-forms-wire"><code>value</code><i class="to"></i></div>
      <div class="dp-forms-wire back"><i class="from"></i><code>valueChange</code></div>
    </div>
    <div class="dp-forms-comp">
      <span class="dp-forms-label">Email</span>
      <span class="dp-forms-input"><i>@</i>ada@lovelace.dev</span>
      <small>a uispace component, controlled</small>
    </div>
    <figcaption>Every uispace input takes its value as a prop and reports changes as an event. That is all a form library needs to drive it.</figcaption>
  </figure>`
  const native = `<form action="/subscribe" method="post">\n  <!-- UI SDK primitives with a name submit like native inputs -->\n  <Slider name="volume" defaultValue={40} />\n  <Switch name="newsletter" />\n  <Select name="plan" items={plans} />\n  <button>Save</button>\n</form>`
  const libs: Partial<Record<Fw, string>> = {
    react: `import { useForm, Controller } from 'react-hook-form'\nimport { InputGroup } from './components/uispace/input-group'\n\nexport function Signup() {\n  const { control, handleSubmit } = useForm({ defaultValues: { email: '' } })\n  return (\n    <form onSubmit={handleSubmit(save)}>\n      <Controller\n        name="email"\n        control={control}\n        rules={{ required: 'Enter your email' }}\n        render={({ field, fieldState }) => (\n          <>\n            <InputGroup value={field.value} onValueChange={(e) => field.onChange(e.value)} type="email" />\n            {fieldState.error && <p role="alert">{fieldState.error.message}</p>}\n          </>\n        )}\n      />\n      <button>Sign up</button>\n    </form>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useField, useForm } from 'vee-validate'\nimport InputGroup from './components/uispace/input-group.vue'\n\nconst { handleSubmit } = useForm()\nconst { value: email, errorMessage } = useField<string>('email', (v) => !!v || 'Enter your email')\nconst onSubmit = handleSubmit(save)\n</script>\n\n<template>\n  <form @submit="onSubmit">\n    <InputGroup :value="email" type="email" @value-change="(e) => (email = e.value)" />\n    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>\n    <button>Sign up</button>\n  </form>\n</template>`,
    svelte: `<script lang="ts">\n  import InputGroup from './components/uispace/input-group.svelte'\n\n  let email = $state('')\n  let error = $derived(email.includes('@') ? '' : 'Enter your email')\n</script>\n\n<form method="post">\n  <InputGroup value={email} type="email" onvaluechange={(e) => (email = e.value)} />\n  <input type="hidden" name="email" value={email} />\n  {#if error}<p role="alert">{error}</p>{/if}\n  <button disabled={!!error}>Sign up</button>\n</form>`,
    solid: `import { createSignal } from 'solid-js'\nimport { InputGroup } from './components/uispace/input-group'\n\nexport function Signup() {\n  const [email, setEmail] = createSignal('')\n  const error = () => (email().includes('@') ? '' : 'Enter your email')\n  return (\n    <form onSubmit={(e) => { e.preventDefault(); save({ email: email() }) }}>\n      <InputGroup value={email()} type="email" onValueChange={(e) => setEmail(e.value)} />\n      {error() && <p role="alert">{error()}</p>}\n      <button disabled={!!error()}>Sign up</button>\n    </form>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'\nimport { InputGroup } from './components/uispace/input-group'\n\n@Component({\n  selector: 'app-signup',\n  imports: [InputGroup, ReactiveFormsModule],\n  template: \`\n    <form (ngSubmit)="save(email.value)">\n      <us-input-group type="email" [value]="email.value ?? ''" (valueChange)="email.setValue($event.value)" />\n      @if (email.touched && email.invalid) { <p role="alert">Enter your email</p> }\n      <button [disabled]="email.invalid">Sign up</button>\n    </form>\n  \`,\n})\nexport class Signup {\n  email = new FormControl('', [Validators.required, Validators.email])\n}`,
    web: `import { defineInputGroup } from './components/uispace/input-group'\ndefineInputGroup()\n\nconst field = document.querySelector('us-input-group')!\nconst hidden = document.querySelector<HTMLInputElement>('input[name=email]')!\nfield.addEventListener('valuechange', (e) => {\n  hidden.value = (e as CustomEvent<{ value: string }>).detail.value\n})`,
  }
  const files = { react: 'Signup.tsx', vue: 'Signup.vue', svelte: 'Signup.svelte', solid: 'Signup.tsx', angular: 'signup.ts', web: 'main.ts' }
  return `<div class="page doc dp">
    ${head('Forms', 'uispace works with the form tools you already use. Primitives submit like native inputs; the richer components are controlled, so any form library can drive them.')}
    ${figure}
    ${h2('file', 'A plain form')}
    ${p('The primitives (Input, Select, Checkbox, Switch, Slider, Radio, Number input, Date picker and the rest, from UI SDK) take a <code>name</code> and join the form around them: they submit with it, reset with it and show up in <code>FormData</code>, with no script of yours.')}
    ${snippet(native, 'form.html')}
    ${h2('form', 'With a form library')}
    ${p('The uispace components that hold a value (an input group, a toggle group, an editable title, an angle or ratio slider) are controlled: pass the value in, update it from the change event. Here is the same email field in each framework\'s usual tool:')}
    ${fwSnippet(libs, files)}
    ${h2('check', 'Errors people can find')}
    <ul class="dp-list">
      <li>Show the message next to the field in an element with <code>role="alert"</code>, so screen readers announce it when it appears.</li>
      <li>Wrap a field in UI SDK's <a href="/c/field/">Field</a> to tie its label, description and error to the control.</li>
      <li>Disable the submit button only while the form is sending; before that, let people press it and see what is missing.</li>
    </ul>
    ${h2('layers', 'Every form component')}
    ${p('All the form primitives side by side, live in the framework you picked, each as its basic example: one height, one edge, one type size. Pick another framework in the sidebar and they mount again.')}
    <div class="dp-sink" data-preview="form-kitchen-sink"><span class="card-loading" aria-hidden="true"></span></div>
    ${next([
      ['Utilities', '/utilities/', 'utils', 'useLocalStorage keeps a draft between visits'],
      ['Accessibility', '/accessibility/', 'a11y', 'Keyboard, labels and contrast'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Registry

export function registry() {
  const item = JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: 'pricing-slider',
    type: 'registry:block',
    dependencies: ['@uispace/core', '@ui-sdk/core', 'animejs'],
    registryDependencies: [`${SITE}/r/theme.json`],
    files: [{ path: 'registry/uispace/pricing-slider.tsx', content: '…', type: 'registry:component', target: '@components/uispace/pricing-slider.tsx' }],
    meta: { docs: `${SITE}/c/pricing-slider/` },
  }, null, 2)
  const own = JSON.stringify({ slug: 'pricing-slider', framework: 'vue', dependencies: ['@uispace/core', '@uispace/theme', 'animejs'], setup: ['Add @import "@uispace/theme"; to your global stylesheet, once'], files: [{ path: 'pricing-slider.vue', content: '…' }] }, null, 2)
  const routes: [string, string, string][] = [
    ['shadcn (React)', `/r/{name}.json`, 'shadcn registry items, plus <code>/r/registry.json</code>'],
    ['shadcn-vue', `/r/shadcn-vue/{name}.json`, 'The same items for the shadcn-vue CLI'],
    ['shadcn-svelte', `/r/shadcn-svelte/{name}.json`, 'The same items for the shadcn-svelte CLI'],
    ['Every framework', `/r/{framework}/{name}.json`, 'uispace\'s own JSON: files, packages and setup for react, vue, svelte, solid, angular and web'],
    ['The index', '/r/index.json', 'Every item: slug, title, description, kind'],
    ['MCP', '/mcp', 'The same registry for agents: <code>search_components</code>, <code>get_component</code>, <code>get_setup</code>'],
  ]
  const figure = `<figure class="doc-figure dp-reg">
    <div class="dp-box">${icon('braces')}<b>One spec per component</b><small>registry/&lt;slug&gt;/&lt;slug&gt;.spec.mjs</small></div>
    <div class="dp-reg-arrow" aria-hidden="true"></div>
    <div class="dp-box accent">${icon('registry')}<b>The registry</b><small>built with the site</small></div>
    <div class="dp-reg-arrow" aria-hidden="true"></div>
    <ul class="dp-reg-outs">
      <li>${icon('terminal')}<b>shadcn CLIs</b><small>React, Vue, Svelte</small></li>
      <li>${icon('braces')}<b>JSON</b><small>all six frameworks</small></li>
      <li>${icon('plug')}<b>MCP server</b><small>your agent</small></li>
      <li>${icon('markdown')}<b>llms.txt</b><small>language models</small></li>
    </ul>
    <figcaption>Everything is generated from the same specs at build time, so the CLI, the JSON, the MCP server and the docs always describe the same files.</figcaption>
  </figure>`
  return `<div class="page doc dp">
    ${head('Registry', 'Every uispace item is published as data: shadcn registry items for the CLIs, plain JSON for every framework, and an MCP server for agents. Use it to install, or to build your own tools on top.')}
    ${figure}
    ${h2('registry', 'Where it lives')}
    ${table(['For', 'URL', 'What you get'], routes.map(([a, b, c]) => [a, `<code>${esc(b)}</code>`, c]))}
    ${h2('braces', 'A shadcn registry item', 'item')}
    ${p('Items follow shadcn\'s <code>registry-item.json</code> schema. <code>registryDependencies</code> pulls in the theme item, which adds <code>@uispace/theme</code> and its CSS import; blocks and templates also list the components they are built from.')}
    ${snippet(item, `/r/pricing-slider.json`)}
    ${h2('package', 'The per-framework JSON', 'framework-json')}
    ${p('For Solid, Angular and Web Components, and for tools of your own, <code>/r/&lt;framework&gt;/&lt;name&gt;.json</code> gives the files with their contents, the packages to install and any setup step, in a shape that doesn\'t need the shadcn CLI.')}
    ${snippet(own, '/r/vue/pricing-slider.json')}
    ${h2('plug', 'For agents')}
    ${p('The MCP server at <code>/mcp</code> reads the same registry. Connect it once and your agent can search, fetch and set up any item in your framework; <a href="/ai/">Using with AI</a> has the setup for each client.')}
    ${next([
      ['llms.txt', '/llms-txt/', 'markdown', 'The registry as text for language models'],
      ['CLI', '/cli/', 'terminal', 'Install from the registry'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- llms.txt

export function llmsTxt(count: number) {
  const sample = `# uispace\n\n> Every component, every framework: primitives, UI components,\n> blocks, charts and page templates for React, Vue, Svelte, Solid,\n> Angular and Web Components.\n\n## Install\n\nuispace is a shadcn registry. React: add "registries" …\n\n## Components\n\n- [Pricing slider](${SITE}/c/pricing-slider/index.md): Usage-based\n  pricing: drag the slider to your volume and the price counts …`
  const figure = `<figure class="doc-figure dp-llms">
    <div class="dp-llms-doc"><div class="dp-term-bar"><i></i><i></i><i></i><span>/llms.txt</span></div><pre><code>${esc(sample)}</code></pre></div>
    <div class="dp-llms-links">
      <div class="dp-llms-link">${icon('markdown')}<span><b>/c/&lt;slug&gt;/index.md</b><small>one page as Markdown: props, events, keyboard, usage</small></span></div>
      <div class="dp-llms-link">${icon('markdown')}<span><b>/skill/SKILL.md</b><small>how to add and restyle uispace</small></span></div>
      <div class="dp-llms-link">${icon('braces')}<span><b>/r/index.json</b><small>the same list, as JSON</small></span></div>
    </div>
  </figure>`
  return `<div class="page doc dp">
    ${head('llms.txt', `A plain-text map of uispace for language models: how to install it and a one-line description of all ${count} items, each linking to its page as Markdown.`)}
    ${figure}
    ${h2('markdown', 'Give it to a model')}
    ${p('Paste the URL into a chat, or put it in your agent\'s instructions. The model reads the index first and fetches only the pages it needs, which keeps its context small.')}
    <div class="dp-2">${snippet(`${SITE}/llms.txt`, 'URL', true)}${snippet(`# AGENTS.md\nFor UI, use uispace components. Index: ${SITE}/llms.txt`, 'AGENTS.md')}</div>
    ${h2('file', 'Every page as Markdown')}
    ${p('Add <code>index.md</code> to any component\'s address for the same page without the site around it: what it is, its props and events, its keyboard map and how to use it in each framework.')}
    ${snippet(`${SITE}/c/pricing-slider/index.md`, 'URL', true)}
    ${next([
      ['Agent skill', '/skill/', 'sparkles', 'Teach your agent the whole workflow'],
      ['Using with AI', '/ai/', 'bot', 'The MCP server and Copy for AI'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Getting started: install, style, change

/** One component taken from install to updates, the way the docs' other pages explain each step. */
export function gettingStarted() {
  const steps: [IconName, string, string, string][] = [
    ['install', 'Install it', 'the CLI', 'install'],
    ['code', 'Use it', 'your page', 'use'],
    ['palette', 'Style it', 'your CSS', 'style'],
    ['animated', 'Tune its motion', 'your CSS', 'motion'],
    ['command', 'Change what it does', 'your component file', 'behaviour'],
    ['history', 'Keep it up to date', 'pnpm update', 'update'],
  ]
  const map = `<figure class="doc-figure gd-map" aria-label="The six steps, and the file each one changes">
    <ol>${steps.map(([i, t, where, id], n) => `<li><a href="#${id}"><span class="gd-n">${n + 1}</span>${icon(i)}<b>${t}</b><small>${where}</small></a></li>`).join('')}</ol>
    <div class="gd-files">
      <div><b>${icon('file')}components/uispace/toggle-group.tsx</b><span>The markup, copied into your project. Yours to edit.</span></div>
      <div><b>${icon('palette')}app.css</b><span>Your styles, over the theme. Nothing to merge on update.</span></div>
      <div><b>${icon('package')}@uispace/core</b><span>The behaviour, installed. Fixes arrive with an update.</span></div>
    </div>
    <figcaption>The guide follows one component, the toggle group, through every step, in a project that runs beside it. Steps 3 and 4 never touch the component file; step 5 changes one import and one call in it.</figcaption>
  </figure>`
  const add = {
    react: 'npx shadcn@latest add @uispace/toggle-group',
    vue: 'npx shadcn-vue@latest add @uispace/toggle-group',
    svelte: `npx shadcn-svelte@latest add ${registryUrl('svelte', 'toggle-group')}`,
    solid: `pnpm add @uispace/core @uispace/theme animejs @ui-sdk/core
# then copy toggle-group.tsx from the component page
# (Installation) into src/components/uispace/`,
    angular: `pnpm add @uispace/core @uispace/theme animejs @ui-sdk/core
# then copy toggle-group.ts from the component page
# (Installation) into src/app/components/uispace/`,
    web: `pnpm add @uispace/core @uispace/theme @uispace/web animejs @ui-sdk/core
# then copy toggle-group.ts from the component page
# (Installation) into src/components/uispace/`,
  }
  const use = {
    react: `import { useState } from 'react'
import { ToggleGroup } from '@/components/uispace/toggle-group'

const views = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
]

export function ViewSwitch() {
  const [view, setView] = useState(['grid'])
  return <ToggleGroup items={views} value={view} onValueChange={(e) => setView(e.value)} />
}`,
    vue: `<script setup lang="ts">
import { ref } from 'vue'
import ToggleGroup from '@/components/uispace/toggle-group.vue'

const views = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
]
const view = ref(['grid'])
</script>

<template>
  <ToggleGroup :items="views" :value="view" @value-change="(e) => (view = e.value)" />
</template>`,
    svelte: `<script lang="ts">
  import ToggleGroup from '$lib/components/uispace/toggle-group.svelte'

  const views = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
]
  let view = $state(['grid'])
</script>

<ToggleGroup items={views} value={view} onvaluechange={(e) => (view = e.value)} />`,
    solid: `import { createSignal } from 'solid-js'
import { ToggleGroup } from './components/uispace/toggle-group'

const views = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
]

export function ViewSwitch() {
  const [view, setView] = createSignal(['grid'])
  return <ToggleGroup items={views} value={view()} onValueChange={(e) => setView(e.value)} />
}`,
    angular: `import { Component, signal } from '@angular/core'
import { ToggleGroup } from './components/uispace/toggle-group'

@Component({
  selector: 'app-view-switch',
  imports: [ToggleGroup],
  template: \`<us-toggle-group [items]="views" [value]="view()" (valueChange)="view.set($event.value)" />\`,
})
export class ViewSwitch {
  views = [
    { value: 'grid', label: 'Grid' },
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
  ]
  view = signal(['grid'])
}`,
    web: `import { defineToggleGroup } from './components/uispace/toggle-group'
import '@uispace/theme'

defineToggleGroup() // <us-toggle-group>
const views = document.createElement('us-toggle-group')
Object.assign(views, {
  items: [
    { value: 'grid', label: 'Grid' },
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
  ],
  value: ['grid'],
})
views.addEventListener('valuechange', (e) => console.log((e as CustomEvent).detail.value))
document.body.append(views)`,
  }
  const files = { react: 'view-switch.tsx', vue: 'ViewSwitch.vue', svelte: 'ViewSwitch.svelte', solid: 'view-switch.tsx', angular: 'view-switch.ts', web: 'main.ts' }
  const cls = {
    react: `<ToggleGroup className="view-switch max-w-sm" items={views} … />`,
    vue: `<ToggleGroup class="view-switch max-w-sm" :items="views" … />`,
    svelte: `<ToggleGroup class="view-switch max-w-sm" items={views} … />`,
    solid: `<ToggleGroup class="view-switch max-w-sm" items={views} … />`,
    angular: `<us-toggle-group class="view-switch max-w-sm" [items]="views" … />`,
    web: `views.className = 'view-switch max-w-sm'`,
  }
  const parts = `/* app.css: your styles, after the theme */
[data-slot="toggle-group"] {
  border-radius: 999px;            /* the track */
}
[data-slot="toggle-group-pill"] {
  border-radius: 999px;            /* the pill that slides */
  background: var(--us-selected-bg);
}
[data-slot="toggle-group-item"][aria-pressed="true"] {
  font-weight: 600;                /* the chosen one */
}`
  const motion = `/* The toggle group from step 3: slower, and no bounce */
.view-switch {
  --us-motion-scale: 1.4;
  --us-motion-bounce: 0;
}
/* Or every component on the page */
:root {
  --us-motion-scale: 0.8;
}`
  const wrapper = `// lib/keep-one-on.ts: framework-free, next to your component file
import { createToggleGroup } from '@uispace/core/toggle-group'

/** A toggle group that never ends up with nothing pressed. */
export function createKeepOneOn(options: Parameters<typeof createToggleGroup>[0]) {
  const group = createToggleGroup(options)
  const toggle = group.toggle
  group.toggle = (value) => {
    const on = group.getState().items.filter((i) => i.on)
    if (on.length === 1 && on[0].value === value) return // the last one stays on
    toggle(value)
  }
  return group
}`
  const swap = {
    react: `// components/uispace/toggle-group.tsx
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '@/lib/keep-one-on'
  …
- const [controller] = useState(() => createToggleGroup({ items: props.items, … }))
+ const [controller] = useState(() => createKeepOneOn({ items: props.items, … }))`,
    vue: `<!-- components/uispace/toggle-group.vue -->
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '@/lib/keep-one-on'
  …
- const controller = createToggleGroup({
+ const controller = createKeepOneOn({`,
    svelte: `<!-- lib/components/uispace/toggle-group.svelte -->
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '$lib/keep-one-on'
  …
- const controller = createToggleGroup({
+ const controller = createKeepOneOn({`,
    solid: `// components/uispace/toggle-group.tsx
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '../../lib/keep-one-on'
  …
- const controller = createToggleGroup({
+ const controller = createKeepOneOn({`,
    angular: `// components/uispace/toggle-group.ts
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '../../lib/keep-one-on'
  …
- protected readonly controller = createToggleGroup({
+ protected readonly controller = createKeepOneOn({`,
    web: `// components/uispace/toggle-group.ts
- import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
+ import { type ToggleOption } from '@uispace/core/toggle-group'
+ import { createKeepOneOn } from '../../lib/keep-one-on'
  …
- #controller = createToggleGroup({
+ #controller = createKeepOneOn({`,
  }
  const swapFile = { react: 'toggle-group.tsx', vue: 'toggle-group.vue', svelte: 'toggle-group.svelte', solid: 'toggle-group.tsx', angular: 'toggle-group.ts', web: 'toggle-group.ts' }
  // Each step opens its file in the live project beside it, and ends with something to try there.
  const tryIt = (text: string) => `<div class="gd-try">${icon('play')}<p><b>Try it</b> ${text}</p></div>`
  const step = (file: string, body: string) => `<section class="gd-step" data-sb-file="${file}">${body}</section>`
  const live = `<aside class="gd-live" data-sb-live data-state="loading" aria-label="The project, live">
    <div class="gd-live-bar">
      <span class="gd-live-dot" aria-hidden="true"></span>
      <b>Live project</b><span class="gd-live-fw" data-fw-label>React</span>
      <small data-sb-file-label>src/App.tsx</small>
      <button type="button" class="gd-live-open" data-sb-newtab aria-label="Open the project in StackBlitz, in a new tab">${icon('arrow')}</button>
    </div>
    <p class="gd-live-note" data-sb-note hidden>The preview runs in Chrome, Edge and other Chromium browsers. Here, <button type="button" class="link" data-sb-newtab>open the project in a new tab</button>.</p>
    <div class="gd-live-frame" data-sb-frame><p class="gd-live-wait">Starting the project on StackBlitz…</p></div>
  </aside>`
  const update = `pnpm update @uispace/core            # behaviour fixes: nothing else to do

git commit -am "My toggle group"     # markup changes: overwrite, then read the diff
npx shadcn@latest add @uispace/toggle-group --overwrite
git diff                              # keep your lines, take the new ones`
  return `<div class="page doc dp gd">
    ${head('Getting started', 'One component, from the command that adds it to the edits that make it yours: its look, its motion and what it does, and how updates still reach you after. Each step opens its file in the live project beside it, so you can change it and watch.')}
    ${map}
    <div class="gd-tour">
      <div class="gd-steps">
    ${step('package.json', `
    ${h2('install', '1. Install it', 'install')}
    ${p('React, Vue and Svelte add it with the shadcn CLI you already use (once you have added uispace to <code>components.json</code>, as <a href="/installation/">Installation</a> shows). The CLI copies the component file into your project, installs its packages and adds the theme to your CSS. Solid, Angular and Web Components install the packages and copy the file from the component\'s page.')}
    ${fwSnippet(add, { react: 'terminal', vue: 'terminal', svelte: 'terminal', solid: 'terminal', angular: 'terminal', web: 'terminal' })}
    ${p('You now have one file, the markup, in <code>components/uispace/</code>, and the behaviour in <code>@uispace/core</code>, which you update like any package.')}
    ${tryIt('Open <code>package.json</code> in the project beside this: these are the packages the CLI installed, and <code>src/components/uispace/</code> holds the file it copied.')}
    `)}
    ${step('app', `
    ${h2('code', '2. Use it', 'use')}
    ${p('Props in, events out, the way components work in your framework. Every prop, slot and event is listed on the component\'s page under <b>API Reference</b>, typed in your editor.')}
    ${fwSnippet(use, files)}
    ${tryIt('In the first group, add <code>multiple</code> and press two views: the value under it lists both.')}
    `)}
    ${step('src/app.css', `
    ${h2('palette', '3. Style it', 'style')}
    ${p('Give it a class: it lands on the component\'s root, and wins over the theme with no <code>cn()</code>, because the theme sits in cascade layers. Tailwind and other frameworks work as they are once the layer order is set (<a href="/css-frameworks/">CSS frameworks</a>).')}
    ${fwSnippet(cls, files)}
    ${p('For the inside, select a part by its name and its state by its attribute. The names are the same in every framework; the component\'s page lists them in <b>Anatomy</b>.')}
    ${snippet(parts, 'app.css')}
    ${p('More: variables, the theme\'s tokens and dark mode, on <a href="/styling/">Styling</a> and <a href="/themes/">Themes and modes</a>.')}
    ${tryIt('In <code>app.css</code>, change the pill\'s <code>border-radius</code> to <code>4px</code>, or give the pressed item a <code>color</code>. The preview updates as you type.')}
    `)}
    ${step('src/app.css', `
    ${h2('animated', '4. Tune its motion', 'motion')}
    ${p('The pill\'s slide is a spring in core. Two CSS variables set how long every spring takes and how much it bounces, on one component or the whole page; reduced motion still wins. Transitions in the theme change like any other style (<a href="/animation/">Animation</a>).')}
    ${snippet(motion, 'app.css')}
    ${tryIt('Set <code>--us-motion-scale</code> to <code>4</code> and press the second group slowly, then <code>0</code> for no motion. Then try a <code>--us-motion-bounce</code> of <code>0.6</code>.')}
    `)}
    ${step('src/lib/keep-one-on.ts,component', `
    ${h2('command', '5. Change what it does', 'behaviour')}
    ${p('Three ways, from least to most of your own code.')}
    ${p('<b>Decide from outside.</b> Most behaviour is already a prop or an event: <code>multiple</code> lets several be pressed, and a controlled <code>value</code> with <code>onValueChange</code> lets you accept, change or refuse each press in your own code (step 2).')}
    ${p('<b>Change an action.</b> The component file creates its controller in one line. Wrap it, and every press, by mouse or keyboard, goes through your code. Here, a group that never ends up with nothing pressed:')}
    ${snippet(wrapper, 'keep-one-on.ts')}
    ${p('Then create it in your component file in place of the original:')}
    ${fwSnippet(swap, swapFile)}
    ${p('The controller keeps its focus handling, arrow keys and spring; only <code>toggle</code> is yours. A controller\'s actions are the methods your component file calls on it (<code>controller.toggle(item.value)</code> here), so the file itself tells you what you can wrap.')}
    ${p('<b>Write your own markup.</b> When the markup you need is nothing like the component\'s, keep the controller and render it yourself: <a href="/customization/#own-markup">Customization</a> shows how.')}
    ${tryIt('Turn on two stages, then try to turn both off: the last stays on. Delete the <code>return</code> line in <code>keep-one-on.ts</code> and try again.')}
    `)}
    ${step('package.json', `
    ${h2('history', '6. Keep it up to date', 'update')}
    ${p('Behaviour fixes come with the package and need nothing from you, even after steps 3 to 5: your CSS and your wrapper sit outside it. A new version of the markup arrives when you add the component again: commit first, overwrite, and let the diff show what changed.')}
    ${snippet(update, 'terminal')}
    ${tryIt('Bump a version in <code>package.json</code> and the project reinstalls: the same thing your <code>pnpm update</code> does.')}
    `)}
      </div>
      ${live}
    </div>
    ${h2('info', 'Questions', 'faq')}
    ${faqList(PAGE_FAQ['getting-started'])}
    ${next([
      ['Styling', '/styling/', 'palette', 'A class, parts, state and variables'],
      ['Animation', '/animation/', 'animated', 'What moves, and how to change it'],
      ['Customization', '/customization/', 'utils', 'Variants, markup, your own markup'],
      ['CLI', '/cli/', 'terminal', 'Adding and updating components'],
    ])}
  </div>`
}
