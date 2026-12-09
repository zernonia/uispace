// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoxelWave } from '@registry-pro/angular/voxel-wave'

@Component({
  selector: 'demo-voxel-wave--slow',
  imports: [VoxelWave],
  template: `
    <uv-voxel-wave [speed]="0.3"><strong class="pro-label">Make waves</strong></uv-voxel-wave>
  `,
})
export class Example {

}
