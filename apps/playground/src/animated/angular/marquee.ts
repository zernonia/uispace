// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Marquee } from '@registry/angular/marquee'
import { frameworks } from '../items'

@Component({
  selector: 'demo-marquee',
  imports: [Marquee],
  template: `
    <us-marquee [items]="frameworks"></us-marquee>
  `,
})
export class Example {
  protected readonly frameworks = frameworks
}
