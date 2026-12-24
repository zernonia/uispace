// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineThemeToggle, type ThemeToggleElement } from '@registry/web/theme-toggle'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineThemeToggle()

  const el = document.createElement('us-theme-toggle') as ThemeToggleElement
  const apply = () => {
    el.dark = true
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.dark ? 'Dark' : 'Light'} theme`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-bar scene-bar-site"
  scene.innerHTML = "<b class=\"scene-brand\"><i></i>Northwind</b><nav class=\"scene-nav\"><span>Docs</span><span>Blog</span><span>Pricing</span></nav><i data-demo-here></i><div class=\"scene-site\"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
