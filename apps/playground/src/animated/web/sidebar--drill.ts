// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { appGroups, appSpaces, appUser, deepGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()
  let page = 'Plan and billing'
  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = deepGroups
    el.value = page
    el.collapseBelow = 480
    el.submenu = 'drill'
    el.brand = 'Settings'
    el.collapse = 'none'
    root.querySelectorAll('[data-live="page"]').forEach((e) => (e.textContent = page))
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    page = e.value
    apply()
    log(root, `Opened ${e.value}`)
  })
  el.addEventListener('workspacechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Moved to ${e.value}`)
  })
  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.value}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-app"
  scene.setAttribute('data-slot', "sidebar-layout")
  scene.innerHTML = "<i data-demo-here></i><div data-slot=\"sidebar-main\" class=\"app-main\"><header class=\"app-top\"><b><span data-live=\"page\">Plan and billing</span></b></header>\n<div class=\"app-rows\">\n<p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=\"\"></i></p>\n<p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=\"\"></i></p>\n<p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>\n</div></div>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
