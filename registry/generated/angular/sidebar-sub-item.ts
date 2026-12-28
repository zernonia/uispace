// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
// Content: children of <us-sidebar-sub-item>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-sub-item',
  host: { style: 'display: contents' },
  template: `
    <li>
      @if (href()) {
        <a data-slot="sidebar-sublink" [attr.href]="href()" [attr.aria-current]="state().value === value() ? 'page' : undefined" (click)="controller.select(value())">
          <span data-slot="sidebar-text">
            <ng-content>

            </ng-content>
          </span>
        </a>
      } @else {
        <button type="button" data-slot="sidebar-sublink" [attr.aria-current]="state().value === value() ? 'page' : undefined" (click)="controller.select(value())">
          <span data-slot="sidebar-text">
            <ng-content>

            </ng-content>
          </span>
        </button>
      }
    </li>
  `,
})
export class SidebarSubItem {

  readonly value = input.required<string>()
  readonly href = input<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
