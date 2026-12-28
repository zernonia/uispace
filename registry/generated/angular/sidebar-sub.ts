// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
// Content: children of <us-sidebar-sub>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-sub',
  host: { style: 'display: contents' },
  template: `
    <li data-slot="sidebar-item" [attr.data-value]="value()" [attr.data-open]="state().openIds.includes(value()) ? '' : undefined">
      <button type="button" data-slot="sidebar-link" [attr.aria-expanded]="state().openIds.includes(value()) ? 'true' : 'false'" (click)="controller.expand(value())">
        <span data-slot="sidebar-icon" aria-hidden="true" [attr.data-tint]="(tint() ?? '') ? '' : undefined" [style.--sidebar-tint]="(tint() ?? '') || 'transparent'">
          @if (controller.icon((icon() ?? '')).path) {
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path [attr.d]="controller.icon((icon() ?? '')).path"></path>
            </svg>
          } @else {
            @if (controller.icon((icon() ?? '')).src) {
              <img alt [attr.src]="controller.icon((icon() ?? '')).src" />
            } @else {
              {{ controller.icon((icon() ?? '')).text }}
            }
          }
        </span>
        <span data-slot="sidebar-text">{{ label() }}</span>
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sidebar-sub" [inert]="!(state().openIds.includes(value()))">
        <button type="button" data-slot="sidebar-back" (click)="controller.expand(value())">{{ label() }}</button>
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
  readonly tint = input<string>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
