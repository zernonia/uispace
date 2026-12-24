// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Spinner } from '@registry/angular/spinner'

@Component({
  selector: 'demo-spinner',
  imports: [Spinner],
  template: `
    <div class="demo-scene scene-deploy scene-upload">
      <img class="scene-cover" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span class="scene-who"><b>Uploading 24 photos</b><small>Kyoto album · 9 left</small></span>
      <div data-slot="stack">
        <us-spinner [size]="size()"></us-spinner>
        <div data-slot="controls"><button type="button" (click)="size.set(size() === 'sm' ? 'md' : size() === 'md' ? 'lg' : 'sm')">Size</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly size = signal('md')
}
