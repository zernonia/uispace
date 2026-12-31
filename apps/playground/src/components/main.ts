// Gallery: every UI SDK component example in one framework at a time (?fw=react),
// all styled by the single @uispace/theme stylesheet.
// The page is dressed whole (data-us on <html>), since the UI SDK examples are primitives written by
// hand. ?scoped takes that off: uispace components only, as in a project with another UI library.
import '@uispace/theme'
if (new URLSearchParams(location.search).has('scoped')) document.documentElement.removeAttribute('data-us')
import '@uispace/scenes/styles.css'
import '@uispace/pro/styles.css'
import './demos.css'
import '../forms/signup.css'
import '../guides/shared/guides.css'
import names from './names.json'

import { FRAMEWORKS, PRO, ANIMATED, EXT, FORMS, GUIDES, mounter, loader, type Framework } from './mount'

// ?fw=vue or #fw=vue (the hash form survives hosts that drop query strings).
const params = new URLSearchParams(location.hash.length > 1 ? location.hash.slice(1) : location.search)
addEventListener('hashchange', () => location.reload())
const fw = (FRAMEWORKS as readonly string[]).includes(params.get('fw') ?? '') ? (params.get('fw') as Framework) : 'react'
const ext = EXT[fw]

document.getElementById('fws')!.innerHTML = FRAMEWORKS.map(
  (f) => `<a href="#fw=${f}"${f === fw ? ' aria-current="page"' : ''}>${f === 'web' ? 'Web Components' : f[0].toUpperCase() + f.slice(1)}</a>`,
).join('')
document.getElementById('count')!.textContent = `${ANIMATED.length + names.length} components`

const theme = document.getElementById('theme')!
theme.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'light' : 'dark'
})
if (params.get('theme')) document.documentElement.dataset.theme = params.get('theme')!

const log = document.getElementById('log')!
let hide: ReturnType<typeof setTimeout>
addEventListener('us-log', (e) => {
  log.textContent = (e as CustomEvent<string>).detail
  log.toggleAttribute('data-show', true)
  clearTimeout(hide)
  hide = setTimeout(() => log.removeAttribute('data-show'), 2400)
})

const gallery = document.getElementById('gallery')!
const only = params.get('c')?.split(',')
const all = [...ANIMATED, ...(names as string[])]
// ?c= can also name an extra demo (`emoji-picker--parts`), for tests of one variant.
const list = only ? only.filter((n) => n.startsWith(FORMS) || n.startsWith(GUIDES) || all.includes(n.split('--')[0])) : all
gallery.innerHTML = list
  .map((n) => `<section class="card" id="${n}" data-component="${n}"${ANIMATED.includes(n.split('--')[0]) ? ' data-uispace' : ''}><h2>${n.replace(/-/g, ' ')}<small>${PRO.includes(n) ? 'uispace pro · ' : ANIMATED.includes(n.split('--')[0]) ? 'uispace · ' : ''}${n}.${ext}</small></h2><div class="demo"><div class="frame" data-us-plain></div></div></section>`)
  .join('')

// ?agent: the agent bridge, for tests (created before anything renders, as it must be).
if (params.has('agent')) {
  const { createAgent, registerTools, agentTools } = await import('@uispace/core/agent')
  const w = window as unknown as Record<string, unknown>
  w.__allow = true
  w.__asked = []
  // __meanwhile: what happens while the person decides.
  w.__agent = createAgent({ allow: async (step) => { (w.__asked as unknown[]).push(step); await (w.__meanwhile as ((step: unknown) => unknown) | undefined)?.(step); return !step.confirm || w.__allow === true } })
  w.__agentTools = agentTools
  w.__registerTools = registerTools
}
const mount = await mounter(fw)
const results = await Promise.all(
  list.map(async (name) => {
    const card = document.getElementById(name)!
    const el = card.querySelector<HTMLElement>('.frame')!
    try {
      const load = loader(fw, name)
      if (!load) throw new Error(`missing ${fw}/${name}.${ext}`)
      await mount(el, await load())
      return true
    } catch (error) {
      card.dataset.error = ''
      el.textContent = String((error as Error)?.stack ?? error)
      console.error(`[${fw}/${name}]`, error)
      return false
    }
  }),
)
document.body.dataset.ready = String(results.filter(Boolean).length)
