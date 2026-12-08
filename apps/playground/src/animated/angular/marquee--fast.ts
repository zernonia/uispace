// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Marquee } from '@registry/angular/marquee'
import { frameworks } from '../items'

@Component({
  selector: 'demo-marquee--fast',
  imports: [Marquee],
  template: `
    <uv-marquee [items]="frameworks" [speed]="140"></uv-marquee>
  `,
})
export class Example {
  protected readonly frameworks = frameworks
}
