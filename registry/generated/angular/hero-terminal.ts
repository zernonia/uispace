// Generated from registry/hero-terminal/hero-terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroTerminal } from '@uispace/core/blocks/hero-terminal'

@Component({
  selector: 'us-hero-terminal',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-terminal" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-terminal-layout">
        <div data-slot="hero-terminal-copy">
          @if (state().badge) {
            <p data-slot="hero-terminal-badge">{{ state().badge }}</p>
          }
          <h1>{{ state().title }}</h1>
          <p data-slot="hero-terminal-subtitle">{{ state().subtitle }}</p>
          <button type="button" data-slot="button" data-variant="solid" (click)="controller.start()">{{ state().primary }}</button>
        </div>
        <div data-slot="hero-terminal-window">
          <div data-slot="hero-terminal-bar" aria-hidden="true"><i></i><i></i><i></i><span>zsh</span></div>
          <div data-slot="hero-terminal-line">
            <span data-slot="hero-terminal-prompt" aria-hidden="true">$</span>
            <code>
              <span aria-hidden="true">{{ state().typed }}</span>
              <span data-slot="sr-only">{{ state().command }}</span>
              <span data-slot="hero-terminal-caret" aria-hidden="true" [attr.data-done]="state().done ? '' : undefined"></span>
            </code>
            <button type="button" data-slot="hero-terminal-copy-button" [attr.data-copied]="state().copied ? '' : undefined" [attr.aria-label]="state().copied ? 'Copied' : 'Copy command'" (click)="controller.copy()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </button>
          </div>
          @if (state().done && state().output) {
            <p data-slot="hero-terminal-output" aria-hidden="true">✓ {{ state().output }}</p>
          }
          <span data-slot="sr-only" role="status">{{ state().copied ? 'Copied to clipboard' : '' }}</span>
        </div>
      </div>
    </section>
  `,
})
export class HeroTerminal {
  readonly badge = input<string>()
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly command = input.required<string>()
  readonly output = input<string>()
  readonly primary = input<string>()
  readonly copy = output<{ command: string }>()
  readonly start = output<{ command: string }>()
  /** The class on <us-hero-terminal>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroTerminal({
    badge: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    command: undefined as unknown as string,
    output: undefined,
    primary: undefined,
    onCopy: (event) => this.copy.emit(event),
    onStart: (event) => this.start.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setCommand(this.command()))
    effect(() => this.controller.setOutput(this.output()))
    effect(() => this.controller.setPrimary(this.primary()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-terminal"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-terminal', controller: this.controller, agent: {'actions':{'copy':'Copy the install command.','start':'Follow the Get started button.'}} })
      el.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
