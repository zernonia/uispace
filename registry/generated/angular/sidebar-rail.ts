// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The edge: drag it (or use the arrow keys) to resize, past the smallest width to collapse, double-click for the first width.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-rail',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" [attr.aria-valuenow]="state().width" [attr.aria-valuemin]="state().minWidth" [attr.aria-valuemax]="state().maxWidth"></div>
  `,
})
export class SidebarRail {

  protected readonly state = inject(SidebarRoot).state
}
