// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Spinner } from '@registry/angular/spinner'

@Component({
  selector: 'demo-spinner--large',
  imports: [Spinner],
  template: `
    <uv-spinner [size]="size()"></uv-spinner>
  `,
})
export class Example {
  protected readonly size = signal('lg')
}
