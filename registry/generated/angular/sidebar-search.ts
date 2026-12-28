// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that filters the items as you type; Enter opens the first.

// Goes inside <us-sidebar-root>, which it shares the controller with.
import { Component, input } from '@angular/core'
import { SidebarRoot } from './sidebar-root'

@Component({
  selector: 'us-sidebar-search',
  host: { style: 'display: contents' },
  template: `
    <label data-slot="sidebar-search" [attr.data-tip]="(placeholder() ?? 'Search')">
      <input type="text" autocomplete="off" [attr.placeholder]="(placeholder() ?? 'Search')" [attr.aria-label]="(placeholder() ?? 'Search')" />
    </label>
  `,
})
export class SidebarSearch {

  readonly placeholder = input<string>()
}
