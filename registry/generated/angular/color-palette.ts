// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createColorPalette, type Swatch } from '@uispace/core/color-palette'

@Component({
  selector: 'us-color-palette',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="color-palette" data-us [attr.class]="hostClass()">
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
  /** The class on <us-color-palette>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="color-palette"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'color-palette', controller: this.controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
      el.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
