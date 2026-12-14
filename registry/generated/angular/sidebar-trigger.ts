// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar to icons, and back.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-trigger',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="sidebar-toggle" [attr.aria-label]="state().toggleLabel" [attr.aria-expanded]="state().collapsed ? 'false' : 'true'" (click)="controller.toggle()"></button>
  `,
})
export class SidebarTrigger {

  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
