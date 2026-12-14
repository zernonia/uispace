// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.
// Content: children of <us-sidebar-sub>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-sub',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <li data-slot="sidebar-item" [attr.data-open]="state().openIds.includes(value()) ? '' : undefined">
      <button type="button" data-slot="sidebar-link" [attr.title]="label()" [attr.aria-expanded]="state().openIds.includes(value()) ? 'true' : 'false'" (click)="controller.expand(value())">
        <span data-slot="sidebar-icon" aria-hidden="true">{{ icon() ?? '' }}</span>
        <span data-slot="sidebar-text">{{ label() }}</span>
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sidebar-sub" [inert]="!state().openIds.includes(value())">
        <ul>
          <ng-content>

          </ng-content>
        </ul>
      </div>
    </li>
  `,
})
export class SidebarSub {

  readonly value = input.required<string>()
  readonly label = input.required<string>()
  readonly icon = input<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
