// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoxelWave, type VoxelWaveElement } from '@registry/web/voxel-wave'

export function mount(root: HTMLElement) {
  defineVoxelWave()

  const el = document.createElement('us-voxel-wave') as VoxelWaveElement
  el.innerHTML = "<strong class=\"scene-label\">Make waves</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
