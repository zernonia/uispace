// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createColorPalette, type Swatch } from '@uiverse/core/color-palette'

@Component({
  selector: 'uv-color-palette',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="color-palette">
      @if (state().heading) {
        <p data-slot="color-palette-title">{{ state().heading }}</p>
      }
      <div data-slot="color-palette-swatches">
        @for (c of state().swatches; track c.id) {
          <button type="button" data-slot="color-palette-swatch" [attr.aria-label]="c.label" [attr.data-copied]="c.copied ? '' : undefined" (click)="controller.copy(c.value)" [style.--swatch]="c.value" [style.--i]="c.i">
            <span data-slot="color-palette-name"><b>{{ c.name }}</b><small>{{ c.note }}</small></span>
          </button>
        }
      </div>
    </div>
  `,
})
export class ColorPalette {
  readonly colors = input.required<Swatch[]>()
  readonly heading = input<string>()
  readonly copy = output<{ value: string }>()

  protected readonly controller = createColorPalette({
    colors: [] as Swatch[],
    heading: undefined,
    onCopy: (event) => this.copy.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setHeading(this.heading()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="color-palette"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
