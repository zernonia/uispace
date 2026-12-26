// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
// Content: children of <us-prompt-input-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'

@Component({
  selector: 'us-prompt-input-root',
  host: { style: 'display: contents' },
  template: `
    <form data-slot="prompt-input" data-us [attr.data-loading]="state().loading ? '' : undefined" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
      <input type="file" multiple data-slot="prompt-input-file" tabindex="-1" />
    </form>
  `,
})
export class PromptInputRoot {
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly loading = input<boolean>()
  readonly models = input<PromptModel[]>()
  readonly model = input<string>()
  readonly send = output<{ text: string; model: string; files: string[] }>()
  readonly stop = output<{ value: string }>()
  readonly valueChange = output<{ value: string }>()
  readonly modelChange = output<{ model: string }>()
  /** The class on <us-prompt-input-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createPromptInput({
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
  readonly state = signal(this.controller.getState())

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
