// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebar, type SidebarElement } from '@registry/web/sidebar'
import { log } from '../../components/web/log'
import { appGroups, appSpaces, appUser } from '../items'

export function mount(root: HTMLElement) {
  defineSidebar()
  let page = 'Inbox'
  const el = document.createElement('us-sidebar') as SidebarElement
  const apply = () => {
    el.groups = appGroups
    el.value = page
    el.workspaces = appSpaces
    el.user = appUser
    el.search = 'Search'
    el.resizable = true
    el.collapseBelow = 480
    el.phone = 'drawer'
    el.variant = 'floating'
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
  scene.innerHTML = "<i data-demo-here></i><div data-slot=\"sidebar-main\" class=\"app-main\"><header class=\"app-top\"><button data-slot=\"sidebar-open\" type=\"button\"></button><b><span data-live=\"page\">Inbox</span></b><span class=\"app-who\"><img src=\"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /></span></header>\n<div class=\"app-cards\">\n<div><img src=\"https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Harbour site</b><span>Photos in, copy due Thursday</span></div>\n<div><img src=\"https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Lisbon guide</b><span>12 of 18 stops written</span></div>\n<div><img src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Kyoto tours</b><span>Waiting for the guide</span></div>\n<div><img src=\"https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Surf school</b><span>Bookings open Monday</span></div>\n</div></div>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
