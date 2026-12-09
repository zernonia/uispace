// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoxelWave } from '@registry-pro/angular/voxel-wave'

@Component({
  selector: 'demo-voxel-wave--colors',
  imports: [VoxelWave],
  template: `
    <uv-voxel-wave [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Make waves</strong></uv-voxel-wave>
  `,
})
export class Example {

}
