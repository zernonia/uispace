// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BrowserTabs } from '@registry/angular/browser-tabs'
import { useLog } from '../../components/angular/log'
import { browserTabs } from '../items'

@Component({
  selector: 'demo-browser-tabs',
  imports: [BrowserTabs],
  template: `
    <uv-browser-tabs [tabs]="browserTabs" (select)="onSelect($event)"></uv-browser-tabs>
  `,
})
export class Example {
  protected readonly browserTabs = browserTabs
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Switched to ${e.id}`)
  }
}
