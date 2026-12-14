// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The area that opens the menu: right-click, long-press, Shift+F10 or the menu key. Its children are the area.
// Content: children of <us-context-menu-target>
// Goes inside <us-context-menu-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ContextMenuRoot } from './context-menu-root'

@Component({
  selector: 'us-context-menu-target',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class ContextMenuTarget {
}
