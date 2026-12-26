// Generated from registry/hero-typewriter/hero-typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroTypewriter } from '@uispace/core/blocks/hero-typewriter'
import { ScrambleText } from './scramble-text'
import { Typewriter } from './typewriter'
import { Marquee } from './marquee'

@Component({
  selector: 'us-hero-typewriter',
  imports: [ScrambleText, Typewriter, Marquee],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-typewriter" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <p data-slot="hero-typewriter-badge">
        <us-scramble-text [text]="state().badge"></us-scramble-text>
      </p>
      <h1>
        {{ state().lead }}

        <us-typewriter [words]="state().words"></us-typewriter>
      </h1>
      @if (state().subheading) {
        <p data-slot="hero-typewriter-sub">{{ state().subheading }}</p>
      }
      <div data-slot="block-actions">
        <button type="button" data-slot="button" data-variant="solid" (click)="controller.action('primary')">{{ state().primary }}</button>
        <button type="button" data-slot="button" data-variant="outline" (click)="controller.action('secondary')">{{ state().secondary }}</button>
      </div>
      @if (state().logos.length) {
        <us-marquee [items]="state().logos"></us-marquee>
      }
    </section>
  `,
})
export class HeroTypewriter {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly lead = input.required<string>()
  readonly words = input.required<string[]>()
  readonly badge = input<string>()
  readonly logos = input<string[]>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  /** The class on <us-hero-typewriter>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroTypewriter({
    heading: undefined,
    subheading: undefined,
    lead: undefined as unknown as string,
    words: [] as string[],
    badge: undefined,
    logos: undefined,
    primary: undefined,
    secondary: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setLead(this.lead()))
    effect(() => this.controller.setWords(this.words()))
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setLogos(this.logos()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-typewriter"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-typewriter', controller: this.controller, agent: {'actions':{'action':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
