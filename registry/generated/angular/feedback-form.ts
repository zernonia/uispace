// Generated from registry/feedback-form/feedback-form.spec.mjs: edit the spec, then run `pnpm generate`.
// A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFeedbackForm, type ToggleOption } from '@uispace/core/blocks/feedback-form'
import { ToggleGroup } from './toggle-group'
import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-feedback-form',
  imports: [ToggleGroup, Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="feedback-form" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="feedback-form-card">
        @if (state().sent) {
          <div data-slot="feedback-form-thanks" role="status">
            <b>Thank you!</b>
            <p>We read every note.</p>
            <button type="button" data-slot="button" data-variant="outline" (click)="controller.again()">Send another</button>
          </div>
        } @else {
          <form>
            <p data-slot="feedback-form-label">How was it? <small>{{ state().moodText }}</small></p>
            <div uiRadioGroup [value]="state().moodPick" data-part="feedback-form-moods" data-variant="tiles" aria-label="How was it?" (valueChange)="controller.mood($any($event))">
              @for (m of state().moods; track m.id) {
                <button uiRadio [value]="m.id" [attr.aria-label]="m.label">{{ m.e }}</button>
              }
            </div>
            <p data-slot="feedback-form-label">What about?</p>
            <us-toggle-group [items]="state().topics" [value]="state().picked" [multiple]="true" (valueChange)="controller.topics($event.value)"></us-toggle-group>
            <textarea data-slot="textarea" name="note" placeholder="Anything else? (optional)" aria-label="Note"></textarea>
            <button type="submit" data-slot="button" data-variant="solid" [disabled]="!state().canSend">Send feedback</button>
          </form>
        }
      </div>
    </section>
  `,
})
export class FeedbackForm {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly topics = input.required<ToggleOption[]>()
  readonly send = output<{ mood: number; topics: string[]; note: string }>()
  /** The class on <us-feedback-form>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFeedbackForm({
    heading: undefined,
    subheading: undefined,
    topics: [] as ToggleOption[],
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTopics(this.topics()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="feedback-form"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'feedback-form', controller: this.controller, agent: {'actions':{'mood':'Choose how it felt by the face’s index, 0 (worst) to 4 (best).','topics':'Set the chosen topics: pass a list of their values.','send':'Send the feedback: pass the note text.','again':'Clear the form to send more feedback.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
