// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.
// Content: children of <us-context-menu-item>
// Goes inside <us-context-menu-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ContextMenuRoot } from './context-menu-root'

@Component({
  selector: 'us-context-menu-item',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" [attr.data-value]="value()" [attr.data-highlighted]="state().highlight === value() ? '' : undefined" [attr.data-danger]="danger() ? '' : undefined" [disabled]="disabled()" (click)="controller.select(value())" (pointerenter)="controller.hover(value())">
      <ng-content>

      </ng-content>
    </button>
  `,
})
export class ContextMenuItem {

  readonly value = input.required<string>()
  readonly disabled = input<boolean>()
  readonly danger = input<boolean>()
  protected readonly controller = inject(ContextMenuRoot).controller
  protected readonly state = inject(ContextMenuRoot).state
}
