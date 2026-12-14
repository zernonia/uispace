// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRetroTv, type RetroTvElement } from '@registry-pro/web/retro-tv'

export function mount(root: HTMLElement) {
  defineRetroTv()

  const el = document.createElement('us-retro-tv') as RetroTvElement
  el.innerHTML = "<strong class=\"pro-label\">Change the channel</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
