// Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createColorStudio, type Swatch } from '@uispace/core/blocks/color-studio'
import { BlossomPicker } from './blossom-picker'
import { ColorPalette } from './color-palette'

@Component({
  selector: 'us-color-studio',
  imports: [BlossomPicker, ColorPalette],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="color-studio" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="color-studio-grid">
        <article data-slot="block-panel" data-panel="pick">
          <header data-slot="block-panel-head"><h3>Pick a colour</h3></header>
          <us-blossom-picker (change)="controller.pick($event.hex)"></us-blossom-picker>
          <button type="button" data-slot="button" [disabled]="!state().canAdd" (click)="controller.add()" [style.--swatch]="state().hex"><i aria-hidden="true"></i>{{ state().addLabel }}</button>
        </article>
        <us-color-palette [colors]="state().swatches" [heading]="state().paletteHeading"></us-color-palette>
      </div>
    </section>
  `,
})
export class ColorStudio {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly colors = input<Swatch[]>()
  readonly max = input<number>()
  readonly add = output<{ value: string }>()
  /** The class on <us-color-studio>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createColorStudio({
    heading: undefined,
    subheading: undefined,
    colors: undefined,
    max: undefined,
    onAdd: (event) => this.add.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setMax(this.max()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="color-studio"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'color-studio', controller: this.controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
