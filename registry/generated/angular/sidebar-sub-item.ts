// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
// Content: children of <us-sidebar-sub-item>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-sub-item',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <li>
      <button type="button" data-slot="sidebar-sublink" [attr.aria-current]="state().value === value() ? 'page' : undefined" (click)="controller.select(value())">
        <ng-content>

        </ng-content>
      </button>
    </li>
  `,
})
export class SidebarSubItem {

  readonly value = input.required<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
