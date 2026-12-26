// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroCentered, type HeroAction } from '@uispace/core/blocks/hero-centered'

@Component({
  selector: 'us-hero-centered',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-centered" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-centered-inner">
        @if (state().badge) {
          <span data-slot="hero-centered-badge"><i>New</i>{{ state().badge }}</span>
        }
        <h1 data-slot="hero-centered-title" [attr.aria-label]="state().title">
          @for (w of state().words; track w.id) {
            <span aria-hidden="true" [style.--i]="w.index">{{ w.word }}</span>
          }
        </h1>
        @if (state().subtitle) {
          <p data-slot="hero-centered-subtitle">{{ state().subtitle }}</p>
        }
        <div data-slot="hero-centered-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
          @if (state().secondary) {
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroCentered {
  readonly badge = input<string>()
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly action = output<HeroAction>()
  /** The class on <us-hero-centered>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroCentered({
    badge: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-centered"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-centered', controller: this.controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
