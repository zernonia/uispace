// Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMentionInput, type MentionTrigger, type Mention } from '@uispace/core/mention-input'

@Component({
  selector: 'us-mention-input',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="mention-input" data-us [attr.class]="hostClass()">
      @if (state().empty) {
        <span data-slot="mention-input-hint" aria-hidden="true">{{ state().placeholder }}</span>
      }
      <div data-slot="mention-input-field" role="textbox" tabindex="0" aria-multiline="true" aria-autocomplete="list" aria-haspopup="listbox" [attr.aria-label]="state().label" [attr.aria-placeholder]="state().placeholder" [attr.aria-controls]="state().open ? 'mention-input-options' : undefined" [attr.aria-activedescendant]="state().activeId"></div>
      @if (state().open) {
        <div data-slot="mention-input-list" popover="manual" id="mention-input-options" role="listbox" [attr.aria-label]="state().listLabel" [attr.data-up]="state().up ? '' : undefined" [style.--x]="state().x" [style.--y]="state().y">
          @for (m of state().items; track m.id) {
            <div data-slot="mention-input-option" role="option" [attr.id]="m.dom" [attr.aria-selected]="m.active ? 'true' : 'false'" [attr.data-active]="m.active ? '' : undefined" (pointermove)="controller.hover(m.i)" (click)="controller.pick(m.id)">
              @if (m.image) {
                <img alt width="28" height="28" decoding="async" [attr.src]="m.image" />
              }
              @if (m.icon) {
                <i aria-hidden="true">{{ m.icon }}</i>
              }
              <span>
                <b>{{ m.label }}</b>
                @if (m.hint) {
                  <small>{{ m.hint }}</small>
                }
              </span>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class MentionInput {
  readonly triggers = input.required<MentionTrigger[]>()
  readonly value = input<string>()
  readonly placeholder = input<string>()
  readonly label = input<string>()
  readonly valueChange = output<{ value: string; mentions: Mention[] }>()
  /** The class on <us-mention-input>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMentionInput({
    triggers: [] as MentionTrigger[],
    value: undefined,
    placeholder: undefined,
    label: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTriggers(this.triggers()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="mention-input"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'mention-input', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
