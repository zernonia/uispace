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


  root.append(el)
}
