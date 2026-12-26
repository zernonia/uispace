// Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
import { LimelightNav } from './limelight-nav'
import { TextReveal } from './text-reveal'

@Component({
  selector: 'us-features-limelight',
  imports: [LimelightNav, TextReveal],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="features-limelight" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <us-limelight-nav [items]="state().items" [value]="state().value" (valueChange)="controller.pick($event.value)"></us-limelight-nav>
      <article data-slot="features-limelight-card" aria-live="polite">
        <div>
          <h3>{{ state().title }}</h3>
          <us-text-reveal by="word" [text]="state().text"></us-text-reveal>
          <ul>
            @for (x of state().points; track x.id) {
              <li>{{ x.t }}</li>
            }
          </ul>
        </div>
        @if (state().image) {
          <img alt decoding="async" [attr.src]="state().image" />
        }
      </article>
    </section>
  `,
})
export class FeaturesLimelight {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly features = input.required<LimelightFeature[]>()
  readonly value = input<string>()
  readonly change = output<{ id: string }>()
  /** The class on <us-features-limelight>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeaturesLimelight({
    heading: undefined,
    subheading: undefined,
    features: [] as LimelightFeature[],
    value: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setFeatures(this.features()))
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="features-limelight"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'features-limelight', controller: this.controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
