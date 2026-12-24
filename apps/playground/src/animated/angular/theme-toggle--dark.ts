// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ThemeToggle } from '@registry/angular/theme-toggle'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-theme-toggle--dark',
  imports: [ThemeToggle],
  template: `
    <div class="demo-scene scene-bar scene-bar-site">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <us-theme-toggle [dark]="true" (change)="onChange($event)"></us-theme-toggle>
      <div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.dark ? 'Dark' : 'Light'} theme`)
  }
}
