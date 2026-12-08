// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ThemeToggle } from '@registry/angular/theme-toggle'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-theme-toggle--dark',
  imports: [ThemeToggle],
  template: `
    <div class="demo-scene scene-bar">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <uv-theme-toggle [dark]="true" (change)="onChange($event)"></uv-theme-toggle>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.dark ? 'Dark' : 'Light'} theme`)
  }
}
