// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The top row: your brand or the Switcher, and usually the Trigger.
// Content: children of <us-sidebar-header>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-header',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-head">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class SidebarHeader {
}
