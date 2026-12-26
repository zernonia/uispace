// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
// Content: children of <us-button-group>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createButtonGroup } from '@uispace/core/button-group'

@Component({
  selector: 'us-button-group',
  host: { style: 'display: contents' },
  template: `
    <div role="group" data-slot="button-group" data-us [attr.data-orientation]="state().orientation ?? 'horizontal'" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class ButtonGroup {
  readonly orientation = input<'horizontal' | 'vertical'>()

  /** The class on <us-button-group>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createButtonGroup({
    orientation: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setOrientation(this.orientation()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="button-group"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'button-group', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
