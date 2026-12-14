// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items.
// Content: children of <us-sidebar-group>
// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-group',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sidebar-group">
      <p data-slot="sidebar-label">{{ label() }}</p>
      <ul>
        <ng-content>

        </ng-content>
      </ul>
    </div>
  `,
})
export class SidebarGroup {

  readonly label = input.required<string>()
}
