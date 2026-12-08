// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AvatarStack } from '@registry/angular/avatar-stack'
import { people } from '../items'

@Component({
  selector: 'demo-avatar-stack--few',
  imports: [AvatarStack],
  template: `
    <div class="demo-scene scene-meeting">
      <span class="scene-who"><b>Design review</b><small>Today, 14:00 · Room 3</small></span>
      <uv-avatar-stack [items]="people" [max]="3"></uv-avatar-stack>
      <p class="scene-hint">6 going · 2 maybe</p>
    </div>
  `,
})
export class Example {
  protected readonly people = people
}
