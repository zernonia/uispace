// Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createVoiceInput } from '@uispace/core/voice-input'

@Component({
  selector: 'us-voice-input',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voice-input" role="group" aria-label="Voice input" data-us [attr.data-phase]="state().phase" [attr.class]="hostClass()">
      <p data-slot="voice-input-words" aria-live="polite">
        @if (state().error) {
          <span data-slot="voice-input-error">{{ state().error }}</span>
        } @else {
          <span>
            @if (state().text) {
              <span>{{ state().said }} <i>{{ state().next }}</i></span>
            } @else {
              <span data-slot="voice-input-hint">{{ state().on ? 'Listening…' : state().hint }}</span>
            }
          </span>
        }
      </p>
      <div data-slot="voice-input-bar">
        <button type="button" data-slot="voice-input-cancel" aria-label="Cancel" [inert]="state().on ? undefined : true" (click)="controller.cancel()"></button>
        <canvas data-slot="voice-input-wave" aria-hidden="true"></canvas>
        <time data-slot="voice-input-time">{{ state().time }}</time>
        <button type="button" data-slot="voice-input-button" [attr.aria-label]="state().label" [attr.aria-pressed]="state().on ? 'true' : 'false'" [attr.aria-busy]="state().wait ? 'true' : 'false'" (click)="controller.toggle()"><i aria-hidden="true"></i></button>
      </div>
    </div>
  `,
})
export class VoiceInput {
  readonly language = input<string>()
  readonly transcribe = input<boolean>()
  readonly text = input<string>()
  readonly placeholder = input<string>()
  readonly sample = input<string>()
  readonly start = output<object>()
  readonly stop = output<{ text: string; seconds: number }>()
  readonly cancel = output<object>()
  readonly error = output<{ reason: 'blocked' | 'missing' }>()
  /** The class on <us-voice-input>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createVoiceInput({
    language: undefined,
    transcribe: undefined,
    text: undefined,
    placeholder: undefined,
    sample: undefined,
    onStart: (event) => this.start.emit(event),
    onStop: (event) => this.stop.emit(event),
    onCancel: (event) => this.cancel.emit(event),
    onError: (event) => this.error.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLanguage(this.language()))
    effect(() => this.controller.setTranscribe(this.transcribe()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setSample(this.sample()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="voice-input"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'voice-input', controller: this.controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
