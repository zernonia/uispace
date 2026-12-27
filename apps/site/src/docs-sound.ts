// The Sound page of the Handbook: @uispace/sound, tried on the page itself (sound-demo.ts).
import { icon, type IconName } from './icons'
import { snippet, head, next, faqList } from './docs-kit'
import { fnGroups } from './docs-core'
import { PAGE_FAQ } from './seo'
import functions from '../../../registry/docs/sound-functions.mjs'
import waves from '../data/sound-waves.json'

type Fw = 'react' | 'vue' | 'svelte' | 'solid' | 'angular' | 'web'
const FWS: Fw[] = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const fwSnippet = (code: Record<Fw, string>, file: Record<Fw, string>) =>
  FWS.map((f) => snippet(code[f], file[f]).replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')
const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const table = (cols: string[], rows: string[][]) =>
  `<div class="dp-table-wrap"><table class="dp-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

/** A sound's shape, 0 to 1 along 0.72 seconds: drawn from the recipes, kept as base-36 digits. */
export const waveOf = (pack: string, cue: string) => [...(waves as Record<string, Record<string, string>>)[pack][cue]].map((d) => parseInt(d, 36) / 35)

export const CUES: [string, string][] = [
  ['tap', 'A button is pressed'],
  ['on', 'A switch, checkbox or toggle turns on'],
  ['off', 'It turns off'],
  ['open', 'A dialog, menu, select or accordion opens'],
  ['close', 'It closes'],
  ['step', 'Another tab, radio or segment is chosen'],
  ['tick', 'A slider moves, higher as it rises'],
  ['success', 'A success toast arrives'],
  ['warning', 'A warning toast'],
  ['error', 'An error toast, or a field turns invalid'],
  ['info', 'Any other toast'],
]
const PACKS: [string, string][] = [
  ['felt', 'A muted piano, low and dark. The default.'],
  ['kalimba', 'Metal tines over a wooden box.'],
  ['soft', 'Round tones, nothing more.'],
]
const name = (s: string) => s[0].toUpperCase() + s.slice(1)
const bars = (w: number[]) => w.map((v) => `<i style="--v:${v.toFixed(2)}"></i>`).join('')
/** Every third bar is enough for the small drawing on a cue's button. */
export const small = (w: number[]) => w.filter((_, i) => i % 3 === 0).slice(0, 20)

export function soundPage() {
  const TRY = ['switch', 'tabs', 'slider', 'dialog', 'toggle-group', 'toaster']
  const setup: Record<Fw, string> = {
    react: `'use client'\nimport { useEffect } from 'react'\nimport { createSound } from '@uispace/sound'\n\n// Render <Sound /> once, in your layout.\nexport function Sound() {\n  useEffect(() => {\n    const sound = createSound({ pack: 'felt' })\n    return () => sound.destroy()\n  }, [])\n  return null\n}`,
    vue: `<script setup lang="ts">\nimport { onMounted, onUnmounted } from 'vue'\nimport { createSound } from '@uispace/sound'\n\nlet sound: ReturnType<typeof createSound> | undefined\nonMounted(() => (sound = createSound({ pack: 'felt' })))\nonUnmounted(() => sound?.destroy())\n</script>`,
    svelte: `<script lang="ts">\n  import { createSound } from '@uispace/sound'\n\n  $effect(() => {\n    const sound = createSound({ pack: 'felt' })\n    return () => sound.destroy()\n  })\n</script>`,
    solid: `import { onSettled } from 'solid-js'\nimport { createSound } from '@uispace/sound'\n\n// Render <Sound /> once, in your layout.\nexport function Sound() {\n  onSettled(() => {\n    const sound = createSound({ pack: 'felt' })\n    return () => sound.destroy()\n  })\n  return null\n}`,
    angular: `import { Component, DestroyRef, afterNextRender, inject } from '@angular/core'\nimport { createSound } from '@uispace/sound'\n\n@Component({ selector: 'app-root', templateUrl: './app.html' })\nexport class App {\n  constructor() {\n    const destroy = inject(DestroyRef)\n    afterNextRender(() => {\n      const sound = createSound({ pack: 'felt' })\n      destroy.onDestroy(() => sound.destroy())\n    })\n  }\n}`,
    web: `import { createSound } from '@uispace/sound'\n\nconst sound = createSound({ pack: 'felt' })`,
  }
  const files: Record<Fw, string> = { react: 'sound.tsx', vue: 'App.vue', svelte: '+layout.svelte', solid: 'sound.tsx', angular: 'app.ts', web: 'main.ts' }
  const choice = `const on = localStorage.getItem('sound') === 'on'\nconst sound = createSound({ muted: !on })\n\n// From your own switch:\nfunction setSound(on: boolean) {\n  localStorage.setItem('sound', on ? 'on' : 'off')\n  sound.setMuted(!on)\n  if (on) sound.play('on')\n}`
  const markup = `<!-- Silent, and everything in it -->\n<section data-sound="off">…</section>\n\n<!-- This one says success, whatever it is -->\n<button data-sound="success">Pay now</button>`
  const own = `createSound({\n  // Your own tap over the rest of felt.\n  pack: {\n    tap: [\n      { w: 'sine', f: 440, to: 330, d: 0.08, g: 0.4 },\n      { w: 'noise', f: 1800, d: 0.01, g: 0.2 },\n    ],\n  },\n})`
  return `<div class="page doc dp snd-page">
    ${head('Sound', 'Give every uispace component a sound with one call. No audio files, no changes to your components, and the same in React, Vue, Svelte, Solid, Angular and Web Components.')}
    <figure class="doc-figure snd" data-snd data-sound="off">
      <div class="snd-stage" data-snd-stage aria-hidden="true">${bars(waveOf('felt', 'success'))}</div>
      <p class="snd-now" role="status"><b data-snd-cue>Success</b> <span data-snd-from>Press anything below to hear it</span></p>
      <div class="snd-packs" role="group" aria-label="Sound pack">${PACKS.map(([id, what], i) => `<button type="button" data-snd-pack="${id}" aria-pressed="${i === 0}"><b>${name(id)}</b><small>${what}</small></button>`).join('')}</div>
      <div class="snd-cues" role="group" aria-label="Play a sound">${CUES.map(([id, when]) => `<button type="button" data-snd-play="${id}"><span class="snd-mini" aria-hidden="true">${bars(small(waveOf('felt', id)))}</span><b>${name(id)}</b><small>${when}</small></button>`).join('')}</div>
      <figcaption>Eleven sounds, each made by the browser as it plays. In Felt and Kalimba, every press takes the next note of a slow tune.</figcaption>
    </figure>
    ${h2('hand', 'Try it on real components', 'try')}
    ${p('These are the components from the docs, in the framework picked in the sidebar. This page is audible while you are on it. The rest of the site stays quiet until you turn on <b>Sound</b> at the bottom of the sidebar.')}
    <div class="snd-try">${TRY.map((s) => `<article><a href="/c/${s}/">${name(s).replace(/-/g, ' ')}</a><div class="snd-demo" data-preview="${s}"></div></article>`).join('')}</div>
    ${h2('install', 'Install', 'install')}
    ${snippet('pnpm add @uispace/sound', 'terminal', true)}
    ${p('It has no dependencies and works with the uispace packages you already have. Call it once, in the browser, where your app starts.')}
    ${fwSnippet(setup, files)}
    ${h2('scheme', 'Let people choose', 'choice')}
    ${p('Sound surprises people, so keep it off until someone asks for it. Start muted, put a switch in your settings and remember the answer.')}
    ${snippet(choice, 'sound.ts')}
    ${h2('compass', 'How it knows', 'how')}
    <figure class="doc-figure snd-flow" aria-label="From a press to a sound">
      <ol>
        <li>${icon('pointer')}<b>Someone presses</b><small>a switch, say</small></li>
        <li>${icon('attrs')}<b>The component says so</b><code>aria-checked="true"</code></li>
        <li>${icon('eye')}<b>Sound reads it</b><small>one listener for the page</small></li>
        <li class="hot">${icon('volume')}<b>The cue plays</b><small>on</small></li>
      </ol>
      <figcaption>Components already tell assistive technology what changed. Sound reads the same attributes, so nothing about a component has to know it exists.</figcaption>
    </figure>
    ${p('<b>Only uispace is heard.</b> uispace components carry a mark on their root, and primitives count when the uispace theme dresses them. A plain button, a native checkbox or another library’s switch on the same page makes no sound. If another library’s part uses the same <code>data-slot</code> name under the uispace theme, silence it with <code>data-sound="off"</code>.')}
    ${p('<b>Only what a person did is heard.</b> A change your code makes on its own is silent. Toasts are the exception, because news can arrive by itself.')}
    ${h2('code', 'In your markup', 'markup')}
    ${p('<code>data-sound</code> on any element has the last word for it and for everything inside.')}
    ${snippet(markup, 'index.html')}
    ${h2('wrench', 'Your own sounds', 'own')}
    ${p('A pack is data: each cue is a list of short voices with a wave, a pitch, a length and a loudness. Give only the cues you want to change.')}
    ${snippet(own, 'sound.ts')}
    ${table(['Field', 'What it is'], [
      ['<code>w</code>', '<code>sine</code>, <code>triangle</code>, <code>square</code>, <code>noise</code> or <code>grain</code> (noise in specks, like paper)'],
      ['<code>f</code>, <code>to</code>', 'Pitch in Hz, and where it glides to'],
      ['<code>at</code>, <code>d</code>, <code>a</code>', 'Seconds: when it starts, how long it rings, how long it takes to rise'],
      ['<code>g</code>', 'Loudness, 0 to 1'],
      ['<code>modes</code>', 'What it rings with above the pitch: <code>[ratio, loudness, length]</code> each'],
      ['<code>room</code>, <code>tune</code>', 'On the pack: how much room is heard, and the notes presses walk through, in semitones'],
    ])}
    ${h2('props', 'Options and methods', 'api')}
    ${table(['Option', 'Default', 'What it does'], [
      ['<code>pack</code>', '<code>felt</code>', '<code>felt</code>, <code>kalimba</code>, <code>soft</code> or your own cues'],
      ['<code>volume</code>', '<code>0.5</code>', '0 to 1'],
      ['<code>muted</code>', '<code>false</code>', 'Starts silent'],
      ['<code>root</code>', '<code>document</code>', 'The part of the page to listen to'],
      ['<code>onPlay</code>', '', 'Called with <code>{ cue, element }</code> for every sound, muted or not'],
    ])}
    ${table(['Method', 'What it does'], [
      ['<code>play(cue)</code>', 'Plays a cue by hand'],
      ['<code>setPack(pack)</code>, <code>setVolume(n)</code>, <code>setMuted(on)</code>', 'Change it while it runs'],
      ['<code>destroy()</code>', 'Stops listening and closes the audio'],
    ])}
    ${fnGroups(functions)}
    ${h2('a11y', 'Accessibility', 'accessibility')}
    <ul class="notes">
      <li>Sound is an extra. Every cue follows something the component already shows and announces, so nothing is lost with it off.</li>
      <li>There is no system setting for interface sounds that a page can read, so give people a switch and start with it off.</li>
      <li>Sounds are short and level with each other. A slider’s ticks are limited to about 26 a second.</li>
      <li>Browsers hold audio back until the first press or key, so nothing can play as the page loads.</li>
    </ul>
    ${h2('faq', 'Questions', 'faq')}
    ${faqList(PAGE_FAQ.sound)}
    ${next([
      ['Toaster', '/c/toaster/', 'animated', 'Give a toast a type, and its sound follows'],
      ['Animation', '/animation/', 'animated', 'The springs behind the components'],
    ])}
  </div>`
}
