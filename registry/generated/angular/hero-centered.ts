// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHeroCentered, type HeroAction } from '@uiverse/core/blocks/hero-centered'

@Component({
  selector: 'uv-hero-centered',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-centered" data-block [attr.data-visible]="state().visible ? '' : undefined">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="hero-centered"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
