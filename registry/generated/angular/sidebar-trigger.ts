// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar, and brings it back.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-trigger',
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="sidebar-toggle" [attr.aria-label]="state().toggleLabel" [attr.data-tip]="state().toggleLabel" [attr.aria-expanded]="state().expanded ? 'true' : 'false'" (click)="controller.toggle()"></button>
  `,
})
export class SidebarTrigger {

  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
