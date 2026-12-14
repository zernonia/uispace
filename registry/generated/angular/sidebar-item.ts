// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.
// Content: children of <us-sidebar-item>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-item',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <li data-slot="sidebar-item">
      <button type="button" data-slot="sidebar-link" [attr.aria-current]="state().value === value() ? 'page' : undefined" [attr.data-active]="state().value === value() ? '' : undefined" (click)="controller.select(value())">
        <span data-slot="sidebar-icon" aria-hidden="true">{{ icon() ?? '' }}</span>
        <span data-slot="sidebar-text">
          <ng-content>

          </ng-content>
        </span>
        @if (badge()) {
          <span data-slot="sidebar-badge">{{ badge() ?? '' }}</span>
        }
      </button>
    </li>
  `,
})
export class SidebarItem {

  readonly value = input.required<string>()
  readonly icon = input<string>()
  readonly badge = input<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
