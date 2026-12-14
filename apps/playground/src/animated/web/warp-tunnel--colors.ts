// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWarpTunnel, type WarpTunnelElement } from '@registry-pro/web/warp-tunnel'

export function mount(root: HTMLElement) {
  defineWarpTunnel()

  const el = document.createElement('us-warp-tunnel') as WarpTunnelElement
  el.innerHTML = "<strong class=\"pro-label\">Hold for warp</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
