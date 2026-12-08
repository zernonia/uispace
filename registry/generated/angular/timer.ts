// Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
// A countdown with a draining ring, start, pause and reset, and a pulse when time is up.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTimer } from '@uiverse/core/timer'

@Component({
  selector: 'uv-timer',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="timer" [attr.data-running]="state().running ? '' : undefined" [attr.data-done]="state().done ? '' : undefined" [style.--timer-progress]="state().progress">
      <div data-slot="timer-face" role="timer" [attr.aria-label]="state().label">
        <span data-slot="timer-ring" aria-hidden="true"></span>
        <span data-slot="timer-text">{{ state().text }}</span>
      </div>
      <div data-slot="timer-actions">
        <button type="button" data-slot="timer-toggle" (click)="controller.toggle()">{{ state().running ? 'Pause' : 'Start' }}</button>
        <button type="button" data-slot="timer-reset" (click)="controller.reset()">Reset</button>
      </div>
    </div>
  `,
})
export class Timer {
  readonly duration = input.required<number>()
  readonly complete = output<{ duration: number }>()

  protected readonly controller = createTimer({
    duration: undefined as unknown as number,
    onComplete: (event) => this.complete.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setDuration(this.duration()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="timer"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
