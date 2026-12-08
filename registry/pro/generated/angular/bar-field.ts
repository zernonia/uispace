// Generated from registry/pro/bar-field/bar-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A city of glowing bars rising and falling in waves; bars swell under the pointer, holding makes them jump.
// Content: children of <uv-bar-field>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBarField } from '@uiverse/pro/bar-field'

@Component({
  selector: 'uv-bar-field',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="bar-field">
      <canvas data-slot="bar-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="bar-field-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BarField {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createBarField({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="bar-field"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
