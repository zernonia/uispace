// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoxelWave, type VoxelWaveElement } from '@registry-pro/web/voxel-wave'

export function mount(root: HTMLElement) {
  defineVoxelWave()

  const el = document.createElement('uv-voxel-wave') as VoxelWaveElement
  el.innerHTML = "<strong class=\"pro-label\">Make waves</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
