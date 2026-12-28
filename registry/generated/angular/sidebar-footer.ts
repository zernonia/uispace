// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The bottom of the sidebar, which stays put while the items scroll.
// Content: children of <us-sidebar-footer>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-footer',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-foot">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class SidebarFooter {
}
