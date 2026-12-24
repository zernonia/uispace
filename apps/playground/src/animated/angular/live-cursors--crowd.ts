// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LiveCursors } from '@registry/angular/live-cursors'
import { peers, peersCrowd } from '../items'

@Component({
  selector: 'demo-live-cursors--crowd',
  imports: [LiveCursors],
  template: `
    <us-live-cursors [peers]="peersCrowd"><div class="scene-plan"><b>Launch plan</b><span>Q3 · 4 people editing</span><i class="scene-plan-photo"></i><i></i><i></i></div></us-live-cursors>
  `,
})
export class Example {
  protected readonly peers = peers
  protected readonly peersCrowd = peersCrowd
}
