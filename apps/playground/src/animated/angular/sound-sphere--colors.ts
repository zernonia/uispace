// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SoundSphere } from '@registry-pro/angular/sound-sphere'

@Component({
  selector: 'demo-sound-sphere--colors',
  imports: [SoundSphere],
  template: `
    <uv-sound-sphere [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Feel the beat</strong></uv-sound-sphere>
  `,
})
export class Example {

}
