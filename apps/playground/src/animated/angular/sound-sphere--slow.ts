// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SoundSphere } from '@registry-pro/angular/sound-sphere'

@Component({
  selector: 'demo-sound-sphere--slow',
  imports: [SoundSphere],
  template: `
    <uv-sound-sphere [speed]="0.3"><strong class="pro-label">Feel the beat</strong></uv-sound-sphere>
  `,
})
export class Example {

}
