// Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroSplit } from '@uispace/core/blocks/hero-split'

@Component({
  selector: 'us-hero-split',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-split" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-split-layout">
        <div data-slot="hero-split-copy">
          <h1 data-slot="hero-split-title">{{ state().title }}</h1>
          <p data-slot="hero-split-subtitle">{{ state().subtitle }}</p>
          <ul data-slot="hero-split-points">
            @for (p of state().points; track p.id) {
              <li [style.--i]="p.index">{{ p.text }}</li>
            }
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act()">{{ state().cta }}</button>
        </div>
        @if (state().image) {
          <img data-slot="hero-split-image" draggable="false" decoding="async" [attr.src]="state().image" [attr.alt]="state().alt" />
        } @else {
          <div data-slot="hero-split-art" aria-hidden="true">
            <div data-slot="hero-split-stack">
              <div data-slot="hero-split-card" data-layer="back"></div>
              <div data-slot="hero-split-card" data-layer="mid"><i></i><i></i><i></i></div>
              <div data-slot="hero-split-card" data-layer="front">
                <b>Revenue</b>
                <strong>$48,210</strong>
                <span data-slot="hero-split-spark"></span>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class HeroSplit {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly points = input<string[]>()
  readonly cta = input<string>()
  readonly image = input<string>()
  readonly alt = input<string>()
  readonly action = output<{ action: 'primary' }>()
  /** The class on <us-hero-split>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroSplit({
    title: undefined as unknown as string,
    subtitle: undefined,
    points: undefined,
    cta: undefined,
    image: undefined,
    alt: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setCta(this.cta()))
    effect(() => this.controller.setImage(this.image()))
    effect(() => this.controller.setAlt(this.alt()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-split"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-split', controller: this.controller, agent: {'actions':{'act':'Follow the call to action.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
