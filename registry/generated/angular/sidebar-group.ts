// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
// Content: children of <us-sidebar-group>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-group',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-group" [attr.data-closed]="(!state().query &amp;&amp; (state().closed[label() ?? ''] ?? !!closed())) ? '' : undefined">
      @if (collapsible()) {
        <button type="button" data-slot="sidebar-label" [attr.aria-expanded]="(!state().query &amp;&amp; (state().closed[label() ?? ''] ?? !!closed())) ? 'false' : 'true'" (click)="controller.fold(label() ?? '', state().closed[label() ?? ''] ?? !!closed())">
          {{ (label() ?? '') }}
          <span data-slot="sidebar-caret" aria-hidden="true"></span>
        </button>
      } @else {
        @if ((label() ?? '')) {
          <p data-slot="sidebar-label">{{ (label() ?? '') }}</p>
        }
      }
      <div data-slot="sidebar-list" [inert]="(!state().query &amp;&amp; (state().closed[label() ?? ''] ?? !!closed()))">
        <ul>
          <ng-content>

          </ng-content>
        </ul>
      </div>
    </div>
  `,
})
export class SidebarGroup {

  readonly label = input<string>()
  readonly collapsible = input<boolean>()
  readonly closed = input<boolean>()
  protected readonly controller = inject(SidebarRoot).controller
  protected readonly state = inject(SidebarRoot).state
}
