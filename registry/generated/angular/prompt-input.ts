// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'

@Component({
  selector: 'us-prompt-input',
  host: { style: 'display: contents' },
  template: `
    <form data-slot="prompt-input" data-us [attr.data-loading]="state().loading ? '' : undefined" [attr.class]="hostClass()">
      @if (state().files.length > 0) {
        <ul data-slot="prompt-input-files">
          @for (file of state().files; track file.id) {
            <li data-slot="prompt-input-chip">
              <span>{{ file.name }}</span>
              <button type="button" [attr.aria-label]="'Remove ' + file.name" (click)="controller.detach(file.id)"></button>
            </li>
          }
        </ul>
      }
      <textarea data-slot="prompt-input-field" aria-label="Message" [attr.placeholder]="state().placeholder"></textarea>
      <div data-slot="prompt-input-bar">
        <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" (click)="controller.browse()"></button>
        <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
        @if (state().models.length > 0) {
          <select data-slot="prompt-input-model" aria-label="Model">
            @for (m of state().models; track m.id) {
              <option [attr.value]="m.id">{{ m.label }}</option>
            }
          </select>
        }
        <button type="submit" data-slot="prompt-input-send" [attr.aria-label]="state().loading ? 'Stop' : 'Send'" [disabled]="!state().loading &amp;&amp; !state().canSend"></button>
      </div>
    </form>
  `,
})
export class PromptInput {
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly loading = input<boolean>()
  readonly models = input<PromptModel[]>()
  readonly model = input<string>()
  readonly send = output<{ text: string; model: string; files: string[] }>()
  readonly stop = output<{ value: string }>()
  readonly valueChange = output<{ value: string }>()
  readonly modelChange = output<{ model: string }>()
  /** The class on <us-prompt-input>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPromptInput({
    value: undefined,
    placeholder: undefined,
    loading: undefined,
    models: undefined,
    model: undefined,
    onSend: (event) => this.send.emit(event),
    onStop: (event) => this.stop.emit(event),
    onValueChange: (event) => this.valueChange.emit(event),
    onModelChange: (event) => this.modelChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setLoading(this.loading()))
    effect(() => this.controller.setModels(this.models()))
    effect(() => this.controller.setModel(this.model()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="prompt-input"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'prompt-input', controller: this.controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
