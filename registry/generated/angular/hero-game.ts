// Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroGame } from '@uispace/core/blocks/hero-game'

@Component({
  selector: 'us-hero-game',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-game" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-game-layout">
        <div data-slot="hero-game-copy">
          <h1>{{ state().heading }}</h1>
          @if (state().subheading) {
            <p data-slot="hero-game-subheading">{{ state().subheading }}</p>
          }
          <div data-slot="hero-game-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
            @if (state().secondary) {
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
            }
          </div>
          @if (state().note) {
            <p data-slot="hero-game-note">{{ state().note }}</p>
          }
        </div>
        <div data-slot="hero-game-board" [attr.data-won]="state().won ? '' : undefined">
          <header>
            <h2>{{ state().prompt }}</h2>
            <p data-slot="hero-game-stars"><i aria-hidden="true">★</i>{{ state().starsLabel }}</p>
          </header>
          <div data-slot="hero-game-frame" aria-hidden="true">
            @for (c of state().cells; track c.id) {
              <span [attr.data-c]="c.c" [attr.data-on]="c.on ? '' : undefined"></span>
            }
          </div>
          <div data-slot="hero-game-numbers" role="group" [attr.aria-label]="state().prompt">
            @for (n of state().numbers; track n.id) {
              <button type="button" [attr.data-c]="n.c" [attr.aria-pressed]="n.on ? 'true' : 'false'" (click)="controller.tap(n.i)" [style.--i]="n.i">{{ n.n }}</button>
            }
          </div>
          <p data-slot="hero-game-message" role="status">{{ state().message }}</p>
        </div>
      </div>
    </section>
  `,
})
export class HeroGame {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly note = input<string>()
  readonly goal = input<number>()
  readonly rounds = input.required<number[][]>()
  readonly cheers = input<string[]>()
  readonly prompt = input<string>()
  readonly over = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  readonly win = output<{ round: number; numbers: number[] }>()
  /** The class on <us-hero-game>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroGame({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    goal: undefined,
    rounds: [] as number[][],
    cheers: undefined,
    prompt: undefined,
    over: undefined,
    onAction: (event) => this.action.emit(event),
    onWin: (event) => this.win.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setGoal(this.goal()))
    effect(() => this.controller.setRounds(this.rounds()))
    effect(() => this.controller.setCheers(this.cheers()))
    effect(() => this.controller.setPrompt(this.prompt()))
    effect(() => this.controller.setOver(this.over()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-game"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-game', controller: this.controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
