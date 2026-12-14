// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoxelText, type VoxelTextElement } from '@registry-pro/web/voxel-text'

export function mount(root: HTMLElement) {
  defineVoxelText()

  const el = document.createElement('us-voxel-text') as VoxelTextElement
  const apply = () => {
    el.text = 'uispace'
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
