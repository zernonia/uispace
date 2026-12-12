// Utilities test page: the same small demo in each framework, driven by tests/e2e/utils.test.mjs.
import '@angular/compiler'
import { createApp } from 'vue'
import { mount, unmount } from 'svelte'
import { render } from '@solidjs/web'
import { createComponent } from '@solidjs/web'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { bootstrapApplication } from '@angular/platform-browser'
import { enableProdMode } from '@angular/core'
import VueDemo from './vue/Demo.vue'
import SvelteDemo from './svelte/Demo.svelte'
import SolidDemo from './solid/Demo'
import ReactDemo from './react/Demo'
import { UtilsDemo } from './angular/Demo'
import { mountWc } from './wc/demo'

enableProdMode()
type Unmount = () => void
const mounts: Record<string, (el: HTMLElement) => Unmount | Promise<Unmount>> = {
  react: (el) => { const r = createRoot(el); flushSync(() => r.render(createElement(ReactDemo))); return () => r.unmount() },
  vue: (el) => { const a = createApp(VueDemo); a.mount(el); return () => a.unmount() },
  svelte: (el) => { const c = mount(SvelteDemo, { target: el }); return () => unmount(c) },
  solid: (el) => render(() => createComponent(SolidDemo, {}), el),
  angular: async (el) => {
    el.append(document.createElement('utils-demo'))
    const app = await bootstrapApplication(UtilsDemo as any)
    return () => app.destroy()
  },
  wc: (el) => mountWc(el),
}

const stage = document.getElementById('stage')!
const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-fw]')]
let current: Unmount | undefined
let busy = Promise.resolve()

function show(fw: string) {
  busy = busy.then(async () => {
    current?.()
    stage.replaceChildren()
    const host = document.createElement('div')
    stage.append(host)
    current = await mounts[fw](host)
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.fw === fw)))
    document.documentElement.dataset.fw = fw
    try { history.replaceState(null, '', '#' + fw) } catch {}
  })
  return busy
}
tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.fw!)))
;(window as any).__show = show
show(location.hash.slice(1) in mounts ? location.hash.slice(1) : 'react')
