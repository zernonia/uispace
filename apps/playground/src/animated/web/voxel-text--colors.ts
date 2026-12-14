// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoxelText, type VoxelTextElement } from '@registry-pro/web/voxel-text'

export function mount(root: HTMLElement) {
  defineVoxelText()

  const el = document.createElement('us-voxel-text') as VoxelTextElement
  const apply = () => {
    el.text = 'uispace'
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
