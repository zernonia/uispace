// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Spinner } from '@registry/angular/spinner'

@Component({
  selector: 'demo-spinner',
  imports: [Spinner],
  template: `
    <div data-slot="stack">
      <uv-spinner [size]="size()"></uv-spinner>
      <div data-slot="controls"><button type="button" (click)="size.set(size() === 'sm' ? 'md' : size() === 'md' ? 'lg' : 'sm')">Size</button></div>
    </div>
  `,
})
export class Example {
  protected readonly size = signal('md')
}
