// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Marquee } from '@registry/angular/marquee'
import { frameworks, tagsList } from '../items'

@Component({
  selector: 'demo-marquee--tags',
  imports: [Marquee],
  template: `
    <uv-marquee [items]="tagsList"></uv-marquee>
  `,
})
export class Example {
  protected readonly frameworks = frameworks
  protected readonly tagsList = tagsList
}
