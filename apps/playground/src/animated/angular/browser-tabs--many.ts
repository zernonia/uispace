// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BrowserTabs } from '@registry/angular/browser-tabs'
import { useLog } from '../../components/angular/log'
import { browserTabs, browserTabsMany } from '../items'

@Component({
  selector: 'demo-browser-tabs--many',
  imports: [BrowserTabs],
  template: `
    <us-browser-tabs [tabs]="browserTabsMany" (select)="onSelect($event)"></us-browser-tabs>
  `,
})
export class Example {
  protected readonly browserTabs = browserTabs
  protected readonly browserTabsMany = browserTabsMany
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Switched to ${e.id}`)
  }
}
