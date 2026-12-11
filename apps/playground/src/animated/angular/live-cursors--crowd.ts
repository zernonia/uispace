// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LiveCursors } from '@registry/angular/live-cursors'
import { peers, peersCrowd } from '../items'

@Component({
  selector: 'demo-live-cursors--crowd',
  imports: [LiveCursors],
  template: `
    <uv-live-cursors [peers]="peersCrowd"><div class="scene-board"><b>Launch plan</b><span>Q3 · 4 people editing</span><i></i><i></i><i></i></div></uv-live-cursors>
  `,
})
export class Example {
  protected readonly peers = peers
  protected readonly peersCrowd = peersCrowd
}
