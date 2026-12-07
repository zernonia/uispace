// Gallery: every UI SDK component example in one framework at a time (?fw=react),
// all styled by the single @uiverse/theme stylesheet.
import '@uiverse/theme'
import '@uiverse/pro/styles.css'
import names from './names.json'

type Mounter = (el: HTMLElement, mod: Record<string, any>) => Promise<unknown> | unknown

const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const
type Framework = (typeof FRAMEWORKS)[number]

// uiverse's own components, generated from registry/*/*.spec.mjs, come first.
// Every registry component (written by scripts/generate-demos.mjs); Pro (WebGL) ones are marked.
import registry from '../animated/index.json'
const PRO = registry.pro
const ANIMATED = [...registry.pro, ...registry.open]
const animated: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob('../animated/react/*.tsx'),
  vue: import.meta.glob('../animated/vue/*.vue'),
  svelte: import.meta.glob('../animated/svelte/*.svelte'),
  solid: import.meta.glob('../animated/solid/*.tsx'),
  angular: import.meta.glob('../animated/angular/*.ts'),
  web: import.meta.glob('../animated/web/*.ts'),
}

const modules: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob(['./react/*.tsx']),
  vue: import.meta.glob(['./vue/*.vue']),
  svelte: import.meta.glob(['./svelte/*.svelte']),
  solid: import.meta.glob(['./solid/*.tsx']),
  angular: import.meta.glob(['./angular/*.ts', '!./angular/log.ts']),
  web: import.meta.glob(['./web/*.ts', '!./web/log.ts']),
}

// Each example exports one component (usually `Example`); a few export helpers alongside it.
const pick = (mod: Record<string, any>) =>
  mod.default ?? mod.Example ?? mod.mount ?? Object.values(mod).find((v) => typeof v === 'function')

async function mounter(fw: Framework): Promise<Mounter> {
  switch (fw) {
    case 'react': {
      const [{ createElement }, { flushSync }, { createRoot }] = await Promise.all([import('react'), import('react-dom'), import('react-dom/client')])
      // flushSync: the card is rendered by the time the gallery reports ready.
      return (el, mod) => { const root = createRoot(el); flushSync(() => root.render(createElement(pick(mod)))) }
    }
    case 'vue': {
      const { createApp } = await import('vue')
      return (el, mod) => createApp(pick(mod)).mount(el)
    }
    case 'svelte': {
      const { mount } = await import('svelte')
      return (el, mod) => mount(pick(mod), { target: el })
    }
    case 'solid': {
      const { render, createComponent } = await import('@solidjs/web')
      return (el, mod) => render(() => createComponent(pick(mod), {}), el)
    }
    case 'angular': {
      await import('@angular/compiler')
      const [{ createComponent }, { createApplication }] = await Promise.all([import('@angular/core'), import('@angular/platform-browser')])
      const app = await createApplication()
      return (el, mod) => {
        const ref = createComponent(pick(mod), { environmentInjector: app.injector, hostElement: el })
        app.attachView(ref.hostView)
        ref.changeDetectorRef.detectChanges()
      }
    }
    case 'web':
      return (el, mod) => pick(mod)(el)
  }
}

// ?fw=vue or #fw=vue (the hash form survives hosts that drop query strings).
const params = new URLSearchParams(location.hash.length > 1 ? location.hash.slice(1) : location.search)
addEventListener('hashchange', () => location.reload())
const fw = (FRAMEWORKS as readonly string[]).includes(params.get('fw') ?? '') ? (params.get('fw') as Framework) : 'react'
const ext = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }[fw]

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
addEventListener('uv-log', (e) => {
  log.textContent = (e as CustomEvent<string>).detail
  log.toggleAttribute('data-show', true)
  clearTimeout(hide)
  hide = setTimeout(() => log.removeAttribute('data-show'), 2400)
})

const gallery = document.getElementById('gallery')!
const only = params.get('c')?.split(',')
const list = [...ANIMATED, ...(names as string[])].filter((n) => !only || only.includes(n))
gallery.innerHTML = list
  .map((n) => `<section class="card" id="${n}" data-component="${n}"${ANIMATED.includes(n) ? ' data-uiverse' : ''}><h2>${n.replace(/-/g, ' ')}<small>${PRO.includes(n) ? 'uiverse pro · ' : ANIMATED.includes(n) ? 'uiverse · ' : ''}${n}.${ext}</small></h2><div class="demo"><div class="frame" data-uv-plain></div></div></section>`)
  .join('')

const mount = await mounter(fw)
const results = await Promise.all(
  list.map(async (name) => {
    const card = document.getElementById(name)!
    const el = card.querySelector<HTMLElement>('.frame')!
    try {
      const load = ANIMATED.includes(name) ? animated[fw][`../animated/${fw}/${name}.${ext}`] : modules[fw][`./${fw}/${name}.${ext}`]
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
