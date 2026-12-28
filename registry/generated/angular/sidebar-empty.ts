// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when the search finds nothing. Goes in the Nav.
// Content: children of <us-sidebar-empty>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-empty',
  host: { style: 'display: contents' },
  template: `
    <p data-slot="sidebar-empty" role="status">
      <ng-content>
        Nothing found
      </ng-content>
    </p>
  `,
})
export class SidebarEmpty {
}
