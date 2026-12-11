// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DiffViewer } from '@registry/angular/diff-viewer'
import { diffBefore, diffAfter } from '../items'

@Component({
  selector: 'demo-diff-viewer--context',
  imports: [DiffViewer],
  template: `
    <uv-diff-viewer [original]="diffBefore" [changed]="diffAfter" [file]="'src/spring.ts'" [context]="1"></uv-diff-viewer>
  `,
})
export class Example {
  protected readonly diffBefore = diffBefore
  protected readonly diffAfter = diffAfter
}
