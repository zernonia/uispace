// Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroRotating } from '@uispace/core/blocks/hero-rotating'

@Component({
  selector: 'us-hero-rotating',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-rotating" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-rotating-layout">
        <h1>
          <span aria-hidden="true">
            {{ state().title }}

            <span data-slot="hero-rotating-words">
              @for (w of state().words; track w.id) {
                <span data-slot="hero-rotating-word" [attr.data-active]="w.active ? '' : undefined" [attr.data-leaving]="w.leaving ? '' : undefined">{{ w.text }}</span>
              }
            </span>
          </span>
          <span data-slot="sr-only">{{ state().title + ' ' + state().current }}</span>
        </h1>
        <p>{{ state().subtitle }}</p>
        <div data-slot="hero-rotating-actions">
          <button type="button" data-slot="button" data-variant="solid" (click)="controller.act('primary')">{{ state().primary }}</button>
          @if (state().secondary) {
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.act('secondary')">{{ state().secondary }}</button>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroRotating {
  readonly title = input.required<string>()
  readonly words = input.required<string[]>()
  readonly subtitle = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly interval = input<number>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  /** The class on <us-hero-rotating>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroRotating({
    title: undefined as unknown as string,
    words: [] as string[],
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    interval: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setWords(this.words()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-rotating"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-rotating', controller: this.controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
