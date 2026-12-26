// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLoader, type LoaderVariant } from '@uispace/core/loader'

@Component({
  selector: 'us-loader',
  host: { style: 'display: contents' },
  template: `
    <span role="status" data-slot="loader" data-us [attr.data-size]="state().size" [attr.class]="hostClass()">
      <span data-slot="loader-art" aria-hidden="true" [attr.data-loader]="state().variant" [style.--n]="state().count">
        @for (p of state().parts; track p.i) {
          <i [style.--i]="p.i">{{ p.t }}</i>
        }
      </span>
      <span data-slot="loader-label">{{ state().label }}</span>
    </span>
  `,
})
export class Loader {
  readonly variant = input<LoaderVariant>()
  readonly label = input<string>()
  readonly text = input<string>()
  readonly size = input<'sm' | 'md' | 'lg'>()

  /** The class on <us-loader>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLoader({
    variant: undefined,
    label: undefined,
    text: undefined,
    size: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setVariant(this.variant()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setSize(this.size()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="loader"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'loader', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
