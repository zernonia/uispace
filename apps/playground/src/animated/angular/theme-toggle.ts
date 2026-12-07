// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ThemeToggle } from '@registry/angular/theme-toggle'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-theme-toggle',
  imports: [ThemeToggle],
  template: `
    <uv-theme-toggle (change)="onChange($event)"></uv-theme-toggle>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.dark ? 'Dark' : 'Light'} theme`)
  }
}
