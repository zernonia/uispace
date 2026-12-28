// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { appGroups, appSpaces, appUser, chatGroups } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()
  let page = 'launch'
  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = chatGroups
    el.value = page
    el.workspaces = appSpaces
    el.search = 'Jump to…'
    el.collapseBelow = 480
    el.variant = 'plain'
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
  scene.innerHTML = "<i data-demo-here></i><div data-slot=\"sidebar-main\" class=\"app-main\"><header class=\"app-top\"><b><span data-live=\"page\">launch</span></b><span class=\"app-who\"><img src=\"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /></span></header>\n<div class=\"app-chat\">\n<p><img src=\"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><span><b>Ada</b> The harbour film is cut. Can someone look at the last ten seconds?</span></p>\n<p><img src=\"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><span><b>Jonas</b> On it. The bells come in a beat early, I think.</span></p>\n<p><img src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><span><b>Maya</b> Agreed, but the wave at the end is lovely. Leave that.</span></p>\n<p><img src=\"https://images.unsplash.com/photo-1595211877493-41a4e5f236b3?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><span><b>Kofi</b> I’ll book the ferry for Saturday then.</span></p>\n</div></div>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
