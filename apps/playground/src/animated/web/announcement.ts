// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAnnouncement, type AnnouncementElement } from '@registry/web/announcement'

export function mount(root: HTMLElement) {
  defineAnnouncement()

  const el = document.createElement('us-announcement') as AnnouncementElement
  el.innerHTML = "<span>Page templates are here</span><span slot=\"tag\">New</span>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
