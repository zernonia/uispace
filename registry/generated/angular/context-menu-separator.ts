// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A line between groups of items.

// Goes inside <us-context-menu-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ContextMenuRoot } from './context-menu-root'

@Component({
  selector: 'us-context-menu-separator',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div role="separator" data-slot="context-menu-separator"></div>
  `,
})
export class ContextMenuSeparator {
}
