// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HoverPreview } from '@registry/angular/hover-preview'
import { projects } from '../items'

@Component({
  selector: 'demo-hover-preview--two',
  imports: [HoverPreview],
  template: `
    <us-hover-preview [items]="projects.slice(0, 2)"></us-hover-preview>
  `,
})
export class Example {
  protected readonly projects = projects
}
