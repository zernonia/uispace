// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { VoxelWave } from '@registry/angular/voxel-wave'

@Component({
  selector: 'demo-voxel-wave--colors',
  imports: [VoxelWave],
  template: `
    <us-voxel-wave [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Make waves</strong></us-voxel-wave>
  `,
})
export class Example {

}
