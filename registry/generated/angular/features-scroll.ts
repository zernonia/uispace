// Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
// Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'

@Component({
  selector: 'us-features-scroll',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-scroll" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <div data-slot="features-scroll-body">
        <ol data-slot="features-scroll-steps">
          @for (it of state().items; track it.id) {
            <li data-slot="features-scroll-step" [attr.data-index]="it.i" [attr.data-active]="it.on ? '' : undefined">
              <button type="button" [attr.aria-current]="it.on ? 'step' : undefined" (click)="controller.show(it.i)"><span>{{ it.n }}</span><b>{{ it.title }}</b></button>
              <p>{{ it.text }}</p>
            </li>
          }
        </ol>
        <div data-slot="features-scroll-sticky">
          <div data-slot="features-scroll-panel" aria-hidden="true">
            @for (it of state().items; track it.id) {
              <div data-slot="features-scroll-scene" [attr.data-active]="it.on ? '' : undefined" [style.--hue]="it.hue">
                @if (it.image) {
                  <img alt draggable="false" decoding="async" [attr.src]="it.image" />
                }
                @if (it.plain) {
                  <i></i>
                }
                @if (it.plain) {
                  <i></i>
                }
                @if (it.plain) {
                  <i></i>
                }
                @if (it.stat) {
                  <b>{{ it.stat }}</b>
                }
                @if (it.plain) {
                  <span>{{ it.title }}</span>
                }
                <ul>
                  @for (x of it.lines; track x.id) {
                    <li [attr.data-tone]="x.tone" [style.--j]="x.j">
                      <span>{{ x.label }}</span>
                      @if (x.meta) {
                        <small>{{ x.meta }}</small>
                      }
                    </li>
                  }
                </ul>
              </div>
            }
            <span data-slot="features-scroll-progress" [style.--p]="state().progress"></span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FeaturesScroll {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly items = input.required<ScrollFeature[]>()

  /** The class on <us-features-scroll>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesScroll({
    heading: undefined as unknown as string,
    subheading: undefined,
    items: [] as ScrollFeature[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-scroll"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-scroll', controller: this.controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
