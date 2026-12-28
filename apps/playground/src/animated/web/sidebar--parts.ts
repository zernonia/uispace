// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSidebarParts } from '@registry/web/sidebar-parts'
import { log } from '../../components/web/log'
import { appGroups, appSpaces, appUser } from '../items'

export function mount(root: HTMLElement) {
  defineSidebarParts()
  const host = document.createElement('div')
  host.innerHTML = "<div class=\"demo-scene scene-app\" data-slot=\"sidebar-layout\">\n  <us-sidebar-root>\n    <us-sidebar-header>\n      <us-sidebar-switcher></us-sidebar-switcher>\n      <us-sidebar-trigger></us-sidebar-trigger>\n    </us-sidebar-header>\n    <us-sidebar-search placeholder=\"Find anything\"></us-sidebar-search>\n    <us-sidebar-nav>\n      <us-sidebar-group label=\"Workspace\">\n        <us-sidebar-item value=\"Inbox\" icon=\"📬\" badge=\"4\">Inbox</us-sidebar-item>\n        <us-sidebar-item value=\"Calendar\" icon=\"📅\" hint=\"Today\">Calendar</us-sidebar-item>\n        <us-sidebar-sub value=\"projects\" label=\"Projects\" icon=\"🗂️\">\n          <us-sidebar-sub-item value=\"Roadmap\">Roadmap</us-sidebar-sub-item>\n          <us-sidebar-sub-item value=\"Launch\">Launch</us-sidebar-sub-item>\n        </us-sidebar-sub>\n      </us-sidebar-group>\n      <us-sidebar-group label=\"Account\" collapsible>\n        <us-sidebar-item value=\"Settings\" icon=\"⚙️\">Settings</us-sidebar-item>\n      </us-sidebar-group>\n      <us-sidebar-empty>No page by that name</us-sidebar-empty>\n    </us-sidebar-nav>\n    <us-sidebar-footer>\n      <div class=\"sidebar-parts-card\"><b>8 days left</b><span>Your trial ends on 6 January.</span><span class=\"sidebar-parts-meter\"><i></i></span></div>\n    </us-sidebar-footer>\n    <us-sidebar-rail></us-sidebar-rail>\n  </us-sidebar-root>\n  <div data-slot=\"sidebar-main\" class=\"app-main\"><header class=\"app-top\"><b><span data-live=\"page\">Inbox</span></b><span class=\"app-who\"><img src=\"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /><img src=\"https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces\" alt=\"\" width=\"32\" height=\"32\" /></span></header>\n  <div class=\"app-cards\">\n  <div><img src=\"https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Harbour site</b><span>Photos in, copy due Thursday</span></div>\n  <div><img src=\"https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Lisbon guide</b><span>12 of 18 stops written</span></div>\n  <div><img src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Kyoto tours</b><span>Waiting for the guide</span></div>\n  <div><img src=\"https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75\" alt=\"\" width=\"360\" height=\"240\" /><b>Surf school</b><span>Bookings open Monday</span></div>\n  </div></div>\n</div>"
  const el = host.querySelector('us-sidebar-root') as any
  let page = 'Inbox'
  el.value = page
  el.workspaces = appSpaces
  el.collapseBelow = 480
  el.addEventListener('valuechange', (event: Event) => {
    const e = (event as CustomEvent).detail
    page = e.value
    root.querySelectorAll('[data-live="page"]').forEach((l) => (l.textContent = page))
    log(root, `Opened ${e.value}`)
  })
  el.addEventListener('workspacechange', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Moved to ${e.value}`)
  })
  el.addEventListener('action', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.value}`)
  })
  root.append(...host.childNodes)
}
