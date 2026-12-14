// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The navigation; the pill glides to the current page inside it.
// Content: children of <us-sidebar-nav>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-nav',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <nav data-slot="sidebar-nav" aria-label="Main">
      <span data-slot="sidebar-pill" aria-hidden="true"></span>
      <ng-content>

      </ng-content>
    </nav>
  `,
})
export class SidebarNav {
}
