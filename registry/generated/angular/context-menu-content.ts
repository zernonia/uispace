// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
// Content: children of <us-context-menu-content>
// Goes inside <us-context-menu-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ContextMenuRoot } from './context-menu-root'

@Component({
  selector: 'us-context-menu-content',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().open) {
      <div role="menu" tabindex="-1" data-slot="context-menu-content" [style.--menu-x]="state().x + 'px'" [style.--menu-y]="state().y + 'px'">
        <ng-content>

        </ng-content>
      </div>
    }
  `,
})
export class ContextMenuContent {

  protected readonly state = inject(ContextMenuRoot).state
}
