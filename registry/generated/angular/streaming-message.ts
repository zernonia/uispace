// Generated from registry/streaming-message/streaming-message.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createStreamingMessage } from '@uispace/core/streaming-message'

@Component({
  selector: 'us-streaming-message',
  host: { style: 'display: contents' },
  template: `
    <article data-slot="streaming-message" data-us [attr.data-busy]="state().busy ? '' : undefined" [attr.aria-busy]="state().busy ? 'true' : 'false'" [attr.class]="hostClass()">
      <div data-slot="streaming-message-text"></div>
      <footer data-slot="streaming-message-actions" [inert]="state().busy ? true : undefined">
        @if (state().many) {
          <span data-slot="streaming-message-turn">
            <button type="button" data-icon="back" aria-label="Previous answer" [disabled]="state().first" (click)="controller.turn(-1)"></button>
            <span aria-live="polite">{{ state().place }}</span>
            <button type="button" data-icon="on" aria-label="Next answer" [disabled]="state().last" (click)="controller.turn(1)"></button>
          </span>
        }
        <button type="button" [attr.data-icon]="state().copied ? 'done' : 'copy'" [attr.aria-label]="state().copied ? 'Copied' : 'Copy'" (click)="controller.copy()"></button>
        <button type="button" data-icon="up" aria-label="Good answer" [attr.aria-pressed]="state().up ? 'true' : 'false'" (click)="controller.rate('up')"></button>
        <button type="button" data-icon="down" aria-label="Bad answer" [attr.aria-pressed]="state().down ? 'true' : 'false'" (click)="controller.rate('down')"></button>
        <button type="button" data-icon="retry" aria-label="Try again" (click)="controller.retry()"></button>
      </footer>
    </article>
  `,
})
export class StreamingMessage {
  readonly answers = input.required<string[]>()
  readonly index = input<number>()
  readonly streaming = input<boolean>()
  readonly speed = input<number>()
  readonly writeIn = input<boolean>()
  readonly retry = output<object>()
  readonly rate = output<{ value: 'up' | 'down' | null }>()
  readonly answerChange = output<{ index: number }>()
  /** The class on <us-streaming-message>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStreamingMessage({
    answers: [] as string[],
    index: undefined,
    streaming: undefined,
    speed: undefined,
    writeIn: undefined,
    onRetry: (event) => this.retry.emit(event),
    onRate: (event) => this.rate.emit(event),
    onAnswerChange: (event) => this.answerChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setAnswers(this.answers()))
    effect(() => this.controller.setIndex(this.index()))
    effect(() => this.controller.setStreaming(this.streaming()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setWriteIn(this.writeIn()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="streaming-message"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'streaming-message', controller: this.controller, agent: {'actions':{'copy':'Copy the answer.','retry':'Ask for another answer.','rate':'Rate the answer: pass \'up\' or \'down\'.','turn':'Show the answer before (-1) or after (1).','skip':'Show the rest at once.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
