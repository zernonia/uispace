// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
// Content: children of <uv-button-group>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createButtonGroup } from '@uiverse/core/button-group'

@Component({
  selector: 'uv-button-group',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div role="group" data-slot="button-group" [attr.data-orientation]="state().orientation ?? 'horizontal'">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class ButtonGroup {
  readonly orientation = input<'horizontal' | 'vertical'>()

  protected readonly controller = createButtonGroup({
    orientation: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setOrientation(this.orientation()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="button-group"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
