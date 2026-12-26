// Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A terminal window that types out commands and prints their output line by line, with a blinking cursor.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTerminal, type TerminalLine } from '@uispace/core/terminal'

@Component({
  selector: 'us-terminal',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="terminal" data-us [attr.data-done]="state().done ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="terminal-bar">
        <span data-slot="terminal-dots" aria-hidden="true"></span>
        <span data-slot="terminal-title">{{ state().title }}</span>
        <button type="button" data-slot="terminal-replay" aria-label="Replay" (click)="controller.replay()">↻</button>
      </div>
      <div data-slot="terminal-body" role="log" aria-live="polite">
        @for (row of state().rows; track row.id) {
          <div data-slot="terminal-line" [attr.data-kind]="row.kind" [attr.data-typing]="row.typing ? '' : undefined">{{ row.text }}</div>
        }
        @if (state().done) {
          <div data-slot="terminal-line" data-kind="command" data-typing></div>
        }
      </div>
    </div>
  `,
})
export class Terminal {
  readonly lines = input.required<TerminalLine[]>()
  readonly heading = input<string>()

  /** The class on <us-terminal>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTerminal({
    lines: [] as TerminalLine[],
    heading: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setHeading(this.heading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="terminal"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'terminal', controller: this.controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
