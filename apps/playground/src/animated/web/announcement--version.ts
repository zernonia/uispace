// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnnouncement, type AnnouncementElement } from '@registry/web/announcement'

export function mount(root: HTMLElement) {
  defineAnnouncement()

  const el = document.createElement('us-announcement') as AnnouncementElement
  el.innerHTML = "<span>Solid and Angular adapters</span><span slot=\"tag\">v2.0</span>"
  const apply = () => {
    // no props
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-photo scene-photo-dusk scene-announce"
  scene.innerHTML = "<i data-demo-here></i><b class=\"scene-title\">Plan less, see more</b><p class=\"scene-text\">Trips put together by people who live there.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
