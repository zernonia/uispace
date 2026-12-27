// The Core, Map and Scene functions pages: registry/docs/{core,map,scene}-functions.mjs, printed.
// A component's own functions and its controller are in its API Reference (render.ts). The live
// pictures on the last two run the very files the pages print (own-demos.ts, data/own.json).
import { icon, type IconName } from './icons'
import { snippet, head, next } from './docs-kit'
import core from '../../../registry/docs/core-functions.mjs'
import maps from '../../../registry/docs/map-functions.mjs'
import scenes from '../../../registry/docs/scene-functions.mjs'
import own from '../data/own.json'

export interface Fn { name: string; sig: string; text: string; code?: string; file?: string }
export interface FnGroup { id: string; title: string; icon: string; text: string; items: Fn[]; file?: string; table?: string[][] }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const md = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
const file = (name: string) => snippet((own as Record<string, string>)[name], `${name}.ts`)

/** Groups of functions, each with its signature and an example. */
export const fnGroups = (groups: FnGroup[]) => groups.map((g) => `<h2 class="doc-h2" id="${g.id}">${icon(g.icon as IconName)}${g.title}</h2>
    <p class="dp-p">${md(g.text)}</p>
    ${g.file ? file(g.file) : ''}
    ${g.table ? `<div class="dp-table-wrap"><table class="dp-table"><thead><tr><th>Name</th><th>What it is</th></tr></thead><tbody>${g.table.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${g.items.map((f) => `<section class="fn-doc" id="fn-${f.name.split(',')[0]}">
      <h3><code>${esc(f.name)}</code></h3><code class="fn-sig">${esc(f.sig)}</code>
      <p class="dp-p">${md(f.text)}</p>
      ${f.file ? `${scene(f.file)}${file(f.file)}` : snippet(f.code!, `${f.name.split(',')[0]}.ts`)}
    </section>`).join('')}`).join('')

const SAYS: Record<string, string> = { ripples: 'Rings spreading from the pointer', sunflower: 'Beads in a sunflower’s spiral, rising and falling' }
const scene = (name: string) => `<div class="own-scene" data-own="${name}" role="img" aria-label="${SAYS[name]}"><canvas data-slot="${name}-canvas"></canvas></div>`

export function coreFunctions() {
  const layer = (id: string, name: string, items: string[]) => `<a class="cf-box" href="#${id}">${icon(core.find((g) => g.id === id)!.icon as IconName)}<b>${name}</b><small>${items.join(', ')}</small></a>`
  const figure = `<figure class="doc-figure cf-figure" aria-label="How the pieces of core fit together">
    <div class="cf-row one"><div class="cf-box plain">${icon('file')}<b>Your markup</b><small>React, Vue, Svelte, Solid, Angular, or none</small></div></div>
    <div class="cf-down" aria-hidden="true"><span>draws its state</span></div>
    <div class="cf-row one">${layer('controllers', 'A controller', ['define', 'store', 'createView'])}</div>
    <div class="cf-down" aria-hidden="true"><span>is made of</span></div>
    <div class="cf-row four">${layer('motion', 'Motion', ['timing', 'spring'])}${layer('gestures', 'Gestures', ['bindSheet'])}${layer('keys', 'Keys', ['matchesCombo'])}${layer('charts', 'Charts', ['scale', 'navigate'])}</div>
    <figcaption>uispace’s own components are built this way, so what you make with these behaves like the rest: same springs, same reduced motion, same keyboard.</figcaption>
  </figure>`
  return `<div class="page doc dp hb cf">
    ${head('Core functions', 'The plain functions uispace is made of. Use them to build a component of your own that moves, listens and speaks like ours, in any framework or none.')}
    ${figure}
    <p class="dp-p">Looking for one component’s function, such as <a href="/c/persona/#api-functions"><code>buildPersona</code></a> or <a href="/c/masked-input/#api-functions"><code>applyMask</code></a>? It is in that component’s API Reference, under Functions, next to its controller. Hooks and composables are under <a href="/utilities/">Utilities</a>, and <a href="/map-functions/">maps</a>, <a href="/scene-functions/">scenes</a> and <a href="/sound/#functions">sound</a> have their own.</p>
    ${fnGroups(core)}
    ${next([
      ['Map functions', '/map-functions/', 'map', 'Draw a map of your own'],
      ['Scene functions', '/scene-functions/', 'webgl', 'Shaders and Three.js on our engine'],
      ['Customization', '/customization/', 'wrench', 'Your markup on one of our controllers'],
    ])}
  </div>`
}

export function mapFunctions() {
  return `<div class="page doc dp hb cf">
    ${head('Map functions', 'What our maps are built from, in <code>@uispace/maps</code>. Draw a map of your own from country shapes, or put your own layers on a street map that follows your theme.')}
    <figure class="doc-figure own-map" data-own="day-night">
      <div class="own-map-plot"></div>
      <figcaption><span data-own-time>Day and night, right now</span><label>Hours from now <input type="range" min="-12" max="12" step="0.25" value="0" aria-valuetext="Now" /></label></figcaption>
    </figure>
    <p class="dp-p">Want a finished one? There are <a href="/browse/map/">nine map components</a> and the blocks made with them.</p>
    ${fnGroups(maps)}
    ${next([
      ['Maps', '/browse/map/', 'map', 'The finished components'],
      ['Core functions', '/core-functions/', 'code', 'Controllers, springs, gestures and charts'],
      ['Scene functions', '/scene-functions/', 'webgl', 'Shaders and Three.js on our engine'],
    ])}
  </div>`
}

export function sceneFunctions() {
  return `<div class="page doc dp hb cf">
    ${head('Scene functions', 'The engine under our WebGL and Three.js scenes, in <code>@uispace/scenes</code>. You write what is drawn; it takes your theme’s colours, answers the pointer and rests when it is off screen.')}
    ${fnGroups(scenes)}
    ${next([
      ['Three.js scenes', '/browse/three/', 'three', 'The finished ones'],
      ['Core functions', '/core-functions/', 'code', 'Controllers, springs, gestures and charts'],
      ['Map functions', '/map-functions/', 'map', 'Draw a map of your own'],
    ])}
  </div>`
}
