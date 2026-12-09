// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoxelText } from '@registry-pro/angular/voxel-text'

@Component({
  selector: 'demo-voxel-text--slow',
  imports: [VoxelText],
  template: `
    <uv-voxel-text [text]="'uiverse'" [speed]="0.3"></uv-voxel-text>
  `,
})
export class Example {

}
