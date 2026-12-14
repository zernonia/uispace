// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A key hint at the end of an item: ⌘C.
// Content: children of <us-context-menu-shortcut>
// Goes inside <us-context-menu-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ContextMenuRoot } from './context-menu-root'

@Component({
  selector: 'us-context-menu-shortcut',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <kbd data-slot="context-menu-shortcut">
      <ng-content>

      </ng-content>
    </kbd>
  `,
})
export class ContextMenuShortcut {
}
