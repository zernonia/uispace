// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoxelText } from '@registry-pro/angular/voxel-text'

@Component({
  selector: 'demo-voxel-text--colors',
  imports: [VoxelText],
  template: `
    <uv-voxel-text [text]="'uiverse'" [colors]="['#22d3ee', '#a78bfa', '#f472b6']"></uv-voxel-text>
  `,
})
export class Example {

}
