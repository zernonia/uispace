// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLiveCursors, type LiveCursorsElement } from '@registry/web/live-cursors'
import { peers, peersCrowd } from '../items'

export function mount(root: HTMLElement) {
  defineLiveCursors()

  const el = document.createElement('us-live-cursors') as LiveCursorsElement
  el.innerHTML = "<div class=\"scene-plan\"><b>Launch plan</b><span>Q3 · 4 people editing</span><i class=\"scene-plan-photo\"></i><i></i><i></i></div>"
  const apply = () => {
    el.peers = peersCrowd
  }
  apply()


  root.append(el)
}
